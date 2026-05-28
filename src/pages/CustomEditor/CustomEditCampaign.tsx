import { emailTempData, TemplateEntry } from "@/templates";
import { inlineStyles, toTitleCase, transformSelection } from "@/helpers";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { GrapesjsCampaignConfig } from "@/components/CustomEditor/config";
import { useOrganizationContext } from "@/context/OrganizationContext";
import { useAdminComposeMail } from "@/services/mailbox/use-mailbox";
import { UpperCaseIcon, LowerCaseIcon, TitleCaseIcon } from "@/assets";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { MdOutlineErrorOutline, MdPalette } from "react-icons/md";
import usePageMetadata from "@/components/UsePageMetadata";
import { contentHTML } from "@/helpers/content.helper";
import ButtonSpinner from "@/components/ButtonSpiner";
import {
  useDeleteBuilderFile,
  useGetAllBuilderUpload,
} from "@/services/builderUpload/use-builderUpload";
import { IoMailOpenSharp } from "react-icons/io5";
import { useUtil } from "@/context/UtilProvider";
import { useUser } from "@/context/AppProvider";
import { BsArrowRepeat } from "react-icons/bs";
import grapesjs, { Editor } from "grapesjs";
import {
  useShowCampaignIndex,
  useViewCampaigns,
} from "@/services/campaign/use-campaign";
import "grapesjs/dist/css/grapes.min.css";
import { TbHierarchy2 } from "react-icons/tb";
import html2canvas from "html2canvas";
import {
  dbCampaignOpts,
  ICampaignDB,
  IndexedDBCrud,
  ManagerState,
} from "@/helpers/indexedbd.helper";
import $ from "jquery";
import "./styles.scss";
import {
  useEffect,
  useState,
  useRef,
  ChangeEvent,
  memo,
  useCallback,
  useMemo,
} from "react";
import InputField from "@/components/InputField";
import Button from "@/components/Button";

// Add interface for PanelTop props
interface PanelTopProps {
  campaignName: string | null;
  isSaving: boolean;
  showIsLoading: boolean;
  isLoadingUpd: boolean;
  isError: {
    load: boolean;
    store: boolean;
  };
  handleOnSave: () => Promise<void>;
  handleOnDone: () => Promise<void>;
}

// Memoized components
const PanelTop = memo(function PanelTop({
  campaignName,
  isSaving,
  showIsLoading,
  isLoadingUpd,
  isError,
  handleOnSave,
  handleOnDone,
}: PanelTopProps) {
  return (
    <div className="panel__top">
      <div>
        <h5 className="page_title">{campaignName || "CampaignName"}</h5>
        <div className="panel__switcher"></div>
      </div>
      <div className="gjs-panel-action-buttons">
        <div className="views-actions"></div>
      </div>
      <div className="panel-action">
        {(isSaving || showIsLoading) && !isLoadingUpd && (
          <div className="saving">
            <BsArrowRepeat fontSize={18} />{" "}
            <span>{isSaving ? "Saving..." : "Loading..."}</span>
          </div>
        )}
        {(isError.load || isError.store) && (
          <div className="error">
            <MdOutlineErrorOutline fontSize={18} />
            <span>
              Error{" "}
              {isError.load ? "loading" : isError.store ? "saving" : "loading"}
            </span>
          </div>
        )}
        <Button
          size="small"
          text={isLoadingUpd || isSaving ? "Updating..." : "Save"}
          loading={isLoadingUpd || isSaving}
          onClick={handleOnSave}
        />
        <Button
          size="small"
          variant="outline"
          text={isLoadingUpd || isSaving ? "Updating..." : "Done"}
          disabled={isLoadingUpd || isSaving}
          onClick={handleOnDone}
        />
      </div>
    </div>
  );
});

const CustomEditorCampaign: React.FC = () => {
  // Memoized selectors
  const { template, setTemplate } = useUtil();
  const { user } = useUser();
  const {
    selectedOrganization: { id: orgID, primaryMember },
  } = useOrganizationContext();

  // State management
  const [manager, setManager] = useState<ManagerState>({
    style: false,
    layer: false,
    email: true,
  });
  const [textValue, setTextValue] = useState({
    To: `${user.name} <${user.email}>`,
    Subject: "Hello World!",
    Preheader: "[Test] - This is test email preview - MailRion",
  });
  const [editor, setEditor] = useState<Editor>();
  const [showIsLoading, setShowIsLoading] = useState(true);
  const [isLoadingUpd, setIsLoadingUpd] = useState<boolean>(false);
  const [builder, setBuilder] = useState({
    panelRight: false,
    panelLeft: true,
  });
  const [isExiting, setIsExiting] = useState({
    panelLeft: false,
    panelRight: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [storeSaved, setStoreSaved] = useState({
    isSaving: false,
    isError: {
      store: false,
      load: false,
    },
  });

  // React Query hooks replacing Redux services (declare without param-dependent hooks here)
  const { data: builderUploads } = useGetAllBuilderUpload();
  const deleteBuilderFile = useDeleteBuilderFile();
  const adminCompose = useAdminComposeMail();

  // Refs
  const isInitialMount = useRef(true);
  const ToCaptureRef = useRef<HTMLDivElement>(null);

  // Hooks
  const navigate = useNavigate();
  const { campaignId } = useParams();
  const params = useSearchParams()[0];
  const orgsId = params.get("orgsId");
  const orgsNum = params.get("orgsNum");

  // Memoized callbacks
  const goBackURL = useCallback(
    (isModal = false) =>
      `/organization/${orgsId}/new-campaign/${campaignId}${
        isModal ? `?modal=true&orgsNum=${orgsNum}` : `?orgsNum=${orgsNum}`
      }`,
    [orgsId, campaignId, orgsNum]
  );

  if (!campaignId) {
    navigate(goBackURL());
    return;
  }

  // Hooks that depend on params
  const { data: campaignIndexData, refetch: refetchCampaign } =
    useShowCampaignIndex({
      organization_id: orgsNum!,
      campaign_id: campaignId!,
    });

  const { refetch: refetchAllCampaigns } = useViewCampaigns(orgsNum!, 1);

  if (!localStorage.getItem("initialized")) {
    localStorage.setItem("initialized", "false");
  }

  const campaignDB = useMemo(
    () => new IndexedDBCrud<ICampaignDB>(dbCampaignOpts),
    []
  );

  const { category, label } = template;

  // Add missing variable declarations
  const campaignName = localStorage.getItem("campaignName");
  const { isSaving, isError } = storeSaved;

  // Initialize htmlData directly if category and label exist
  const initialHtmlData =
    category && label
      ? (
          emailTempData as unknown as {
            [key: string]: Record<string, TemplateEntry>;
          }
        )[category][label].content
      : null;

  const [htmlData, setHtmlData] = useState<Record<string, string> | null>(
    initialHtmlData
  );

  // Keep the useEffect for updates
  useEffect(() => {
    if (category && label) {
      const tempData = (
        emailTempData as unknown as {
          [key: string]: Record<string, TemplateEntry>;
        }
      )[category][label];
      setHtmlData(tempData.content);
    }
  }, [category, label]);

  // Memoized callbacks
  const handleManager = useCallback((key: keyof ManagerState) => {
    setManager((prevState) => {
      const newState: ManagerState = Object.keys(prevState).reduce(
        (acc, curr) => {
          acc[curr as keyof ManagerState] = false;
          return acc;
        },
        {} as ManagerState
      );
      newState[key] = true;
      return newState;
    });
  }, []);

  const handleOpen = useCallback(
    (name: "panelRight" | "panelLeft") =>
      setBuilder((prevState) => ({ ...prevState, [name]: true })),
    []
  );

  const handleClose = useCallback((name: "panelRight" | "panelLeft") => {
    setIsExiting((prevState) => ({ ...prevState, [name]: true }));
    setTimeout(() => {
      setIsExiting((prevState) => ({ ...prevState, [name]: false }));
      setBuilder((prevState) => ({ ...prevState, [name]: false }));
    }, 500);
  }, []);

  const handleOnChange = useCallback((evt: ChangeEvent<HTMLInputElement>) => {
    const { value, name } = evt.target;
    setTextValue((prevState) => ({ ...prevState, [name]: value }));
  }, []);

  // Memoized functions
  const captureScreenshot = useCallback(async (): Promise<Blob | null> => {
    if (!editor) return null;

    const html = editor.getHtml();
    const css = editor.getCss();
    const initTempData = await initialTemplateLoad();

    const campaign = await campaignDB.get(`mlrCampaign-${campaignId}`);
    const canvasData = campaign?.canvasData;

    const content = contentHTML({
      html,
      css,
      showScripts: true,
      showTailwindScript: true,
      canvasData,
      initTempData,
    });

    return new Promise((resolve) => {
      const iframe = document.createElement("iframe");
      iframe.style.width = "900px";
      iframe.style.height = "700px";
      iframe.style.position = "absolute";
      iframe.style.top = "-999px";
      document.body.appendChild(iframe);

      const iframeDoc =
        iframe.contentDocument || iframe.contentWindow?.document;
      if (iframeDoc) {
        iframeDoc.open();
        iframeDoc.write(content);
        iframeDoc.close();

        iframe.onload = () => {
          setTimeout(async () => {
            const canvas = await html2canvas(iframeDoc.body, {
              useCORS: true,
              scale: window.devicePixelRatio,
              width: iframe.clientWidth,
              height: iframe.clientHeight,
            });

            canvas.toBlob((blob) => {
              document.body.removeChild(iframe);
              resolve(blob || null);
            }, "image/png");
          }, 1000);
        };
      } else {
        resolve(null);
      }
    });
  }, [editor, campaignId, campaignDB]);

  usePageMetadata({
    title: "Create Campaign templates",
    description:
      "Develop your pages with ease using our custom campaign editor.",
  });

  // Memoize handlers that depend on state
  const handleOnSave = useCallback(async () => {
    if (!editor) return;
    await updateCampaignDataToDB(editor);
  }, [editor]);

  const handleOnDone = useCallback(async () => {
    if (editor) {
      await updateCampaignDataToDB(editor);
      navigate(goBackURL(false));
    }

    if (category && label) {
      localStorage.setItem("category", JSON.stringify(null));
      localStorage.setItem("label", JSON.stringify(null));
      setTemplate({ category: null, label: null });
    }
  }, [editor, navigate, goBackURL, category, label]);

  // Memoize updateDataToDB
  const updateCampaignDataToDB = async (editor: Editor) => {
    setIsLoadingUpd(true);
    setShowIsLoading(false);

    try {
      // Extract HTML, CSS, and project data with null checks
      const html = editor.getHtml()?.trim() || "";
      const css = editor.getCss()?.trim() || "";
      const projectData = editor.getProjectData() || {};

      // Fetch API response for Campaign
      const resp = campaignIndexData;

      if (!resp) {
        navigate(goBackURL());
        return;
      }

      const campaign = await campaignDB.get(`mlrCampaign-${campaignId ?? ""}`);
      const campDataResp = resp.message.attributes;
      const screenshotBlob = await captureScreenshot();
      const response = await fetch("/placeholder.png");
      const altScreenshotBlob = await response.blob();
      const screenshot = screenshotBlob || altScreenshotBlob;

      const blankContent = {
        html: "",
        css: "",
        headContent: "",
      };

      const blankCanvas = { styles: [], scripts: [] };
      const remoteCampaignContent =
        campDataResp.email_builder?.attributes?.content ?? blankContent;
      const remoteCampaignCanvas =
        campDataResp.email_builder?.attributes?.canvasData ?? blankCanvas;
      const content =
        remoteCampaignContent || campaign?.content || blankContent;
      const canvasData =
        campaign?.canvasData || remoteCampaignCanvas || blankCanvas;

      const storeData = await editor.StorageManager.store({
        ...projectData,
        userId: user.id,
        campaignId: campaignId,
        canvasData,
        screenshot,
        headContent: content?.headContent || "",
      });
      const { headContent = "", screenshot: scr, ...rest } = storeData || {};

      if (!storeData) return navigate(goBackURL());

      const campaignID = `mlrCampaign-${campaignId}`;
      const { email_builder, ...restCampaignData } = campDataResp;
      await campaignDB.update(campaignID, {
        ...(rest as ICampaignDB),
        content: {
          html: html || "",
          css: css || "",
          headContent: content?.headContent || "",
        },
        campaign: restCampaignData,
      });
    } catch (error) {
      console.error("Error updating data to DB:", error);
    } finally {
      setIsLoadingUpd(false);
    }
  };

  const adjustRtePosition = () => {
    const rteToolbar = document.querySelector<HTMLElement>(".gjs-rte-toolbar");
    const canvas = document.querySelector<HTMLElement>("iframe");

    if (rteToolbar && canvas) {
      // Calculate bounding rectangles once
      const canvasRect = canvas.getBoundingClientRect();
      const toolbarRect = rteToolbar.getBoundingClientRect();

      // Use these variables for overflow detection
      if (toolbarRect.x > -180) {
        rteToolbar.classList.add("fixed-rte-toolbar");
      } else {
        rteToolbar.classList.remove("fixed-rte-toolbar");
      }
    }
  };

  const initialTemplateLoad = async () => {
    // Fetch the HTML and extract styles/scripts before initializing GrapesJS
    if (!htmlData) {
      console.warn("htmlData is not yet loaded");
      return undefined;
    }

    try {
      const response = await fetch(htmlData["home"]);
      const html = await response.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, "text/html");

      // Extract <body> content
      const bodyContent = doc.body.innerHTML;

      // Extract <head> content
      const headContent = doc.head.innerHTML;

      // Extract inline styles
      const inlineStyles = Array.from(doc.querySelectorAll("style")).map(
        (style) => style.innerHTML
      );

      // Extract external styles (links)
      const externalLinks = Array.from(
        doc.querySelectorAll("link[rel='stylesheet']")
      ).map((link) => (link as HTMLLinkElement).href);

      // Extract external scripts
      const externalScripts = Array.from(
        doc.querySelectorAll("script[src]")
      ).map((script) => (script as HTMLScriptElement).src);

      return {
        bodyContent,
        headContent,
        inlineStyles,
        externalLinks,
        externalScripts,
      };
    } catch (error) {
      console.error("Error loading template:", error);
      return undefined;
    }
  };

  const campaignInit = (editor: Editor) => {
    const init = localStorage.getItem("initialized");

    if (editor.getHtml().length <= 23 && init === "true") {
      editor.DomComponents.addComponent({
        tagName: "table",
        type: "table",
        removable: false,
        draggable: false,
        copyable: false,
        attributes: { class: "main-body" },
        components: [
          {
            tagName: "tbody",
            type: "tbody",
            removable: false,
            draggable: false,
            copyable: false,
            components: [
              {
                tagName: "tr",
                type: "row",
                removable: false,
                draggable: false,
                copyable: false,
                components: [
                  {
                    tagName: "td",
                    type: "cell",
                    removable: false,
                    draggable: false,
                    copyable: false,
                    attributes: { class: "main-body-cell" },
                    style: {
                      "vertical-align": "middle",
                      margin: 0,
                    },
                    components: [
                      {
                        tagName: "table",
                        type: "table",
                        removable: false,
                        draggable: false,
                        copyable: false,
                        attributes: { class: "container" },
                        components: [
                          {
                            tagName: "tbody",
                            type: "tbody",
                            removable: false,
                            draggable: false,
                            copyable: false,
                            components: [
                              {
                                tagName: "tr",
                                type: "row",
                                removable: false,
                                draggable: false,
                                copyable: false,
                                components: [
                                  {
                                    tagName: "td",
                                    type: "cell",
                                    removable: false,
                                    draggable: false,
                                    copyable: false,
                                    attributes: { class: "container" },
                                    style: {
                                      "vertical-align": "middle",
                                      margin: 0,
                                    },
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                        style: {
                          "border-collapse": "separate",
                          "border-spacing": "5px",
                          "max-width": "600px",
                          margin: "auto",
                          width: "90%",
                          "min-height": "150px",
                          padding: "3px",
                          background: "#ffffff",
                          "box-shadow": "0 3px 6px 0 #ececec",
                          "-webkit-box-shadow": "0 3px 6px 0 #ececec",
                          "-moz-box-shadow": "0 3px 6px 0 #ececec",
                        },
                        traits: [
                          {
                            label: "Id",
                            name: "id",
                          },
                        ],
                      },
                      {
                        tagName: "a",
                        type: "link",
                        removable: false,
                        draggable: false,
                        copyable: false,
                        attributes: {
                          href: "https://mailrion-main.vercel.app/",
                          target: "_blank",
                        },
                        style: {
                          display: "flex",
                          width: "fit-content",
                          gap: "5px",
                          "align-items": "center",
                          border: "1px solid #E8E8E8",
                          cursor: "pointer",
                          padding: "2px 4px",
                          margin: "2rem auto",
                          "text-decoration": "none",
                        },
                        components: [
                          {
                            tagName: "img",
                            removable: false,
                            draggable: false,
                            copyable: false,
                            attributes: {
                              src: "https://res.cloudinary.com/dgbwenfdp/image/upload/t_mailrion/PoweredbyMailRion",
                              alt: "Logo",
                            },
                            style: {
                              height: "auto",
                              width: "68px",
                            },
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
        style: {
          "border-collapse": "separate",
          "border-spacing": "5px",
          width: "100%",
          height: "100%",
          "min-height": "150px",
          padding: "3px",
          background: "#F9F9F9",
        },
        traits: [
          {
            label: "Id",
            name: "id",
          },
        ],
      });
    }
  };

  const canvasClear = (editor: Editor) => {
    editor.DomComponents.clear();
    editor.CssComposer.clear();
  };

  // Add loading state
  const [isEditorLoading, setIsEditorLoading] = useState(true);

  // Handle initial Data and Page Loading
  const loadGrapesJs = async () => {
    try {
      setIsEditorLoading(true);
      const initialized = localStorage.getItem("initialized");

      if (initialized === "false") {
        setShowIsLoading(true);
        await loadCampaignGrapesJs();
        return;
      }

      const initTempData = await initialTemplateLoad();
      const campaign = await campaignDB.get(`mlrCampaign-${campaignId}`);
      const canvasData = campaign?.canvasData;
      const assetResp = builderUploads?.data;

      const initExtData = {
        styles: initTempData?.externalLinks || [],
        scripts: initTempData?.externalScripts || [],
      };

      const config = GrapesjsCampaignConfig(
        user.id,
        campaignId || "",
        orgsNum || orgID,
        {
          content: {
            html: "",
            css: "",
            headContent: initTempData
              ? initTempData.headContent
              : campaign?.content.headContent,
          },
        },
        assetResp || [],
        initTempData ? initExtData : canvasData,
        refetchCampaign,
        refetchAllCampaigns
      );

      const canvasObj = {
        ...config.canvas,
        styles: [
          ...(config.canvas?.styles || []),
          ...(initTempData
            ? initTempData.externalLinks
            : canvasData?.styles || []),
        ],
        scripts: [
          ...(config.canvas?.scripts || []),
          ...(initTempData
            ? initTempData.externalScripts
            : canvasData?.scripts || []),
        ],
      };

      const editorInstance = grapesjs.init({ ...config, canvas: canvasObj });
      setEditor(editorInstance);
      addCommands(editorInstance);
      actionEvents(editorInstance);
      addRTE(editorInstance);
      customPlugin(editorInstance);
      imageUploader(editorInstance);

      if (initTempData) {
        editorInstance.setComponents(initTempData.bodyContent);
        editorInstance.setStyle(initTempData.inlineStyles.join("\n"));
      }

      localStorage.setItem("isGetPageTemplate", "false");
      const canvas = editorInstance.Canvas;
      const selected = editorInstance.getSelected();
      canvas.scrollTo(selected, { behavior: "smooth" });
      canvas.scrollTo(selected, { force: true });
    } catch (error) {
      console.error("Failed to fetch canvas data:", error);
    } finally {
      setIsEditorLoading(false);
      setShowIsLoading(false);
    }
  };

  // Handle Subsequent Data and Page Loading
  const loadCampaignGrapesJs = async () => {
    try {
      setIsEditorLoading(true);

      // Fetch the API response for campaign/newsletter
      const resp = campaignIndexData?.message;
      const campaign = await campaignDB.get(`mlrCampaign-${campaignId ?? ""}`);
      const assetResp = builderUploads?.data;

      if (!resp) {
        navigate(goBackURL());
        return;
      }

      // Extract attributes safely
      const campData = resp.attributes ?? {};
      const newtxt = "New Campaign";
      const txtId = campaignId.slice(0, 5);
      const campTitle =
        campData.title === newtxt ? `${newtxt} ${txtId}` : campData.title;
      localStorage.setItem("campaignName", campTitle);

      const remoteCanvas = campData.email_builder.attributes.canvasData;
      const remoteContent = campData.email_builder?.attributes.content;

      const canvasData = campaign?.canvasData ||
        remoteCanvas || { scripts: [], styles: [] };
      const content = remoteContent ||
        campaign?.content || { html: "", css: "", headContent: "" };

      // Initialize external styles and scripts
      const initExtData = {
        styles: canvasData?.styles || [],
        scripts: canvasData?.scripts || [],
      };

      // Configure GrapesJS
      const config = GrapesjsCampaignConfig(
        user.id,
        campaignId || "",
        orgsNum || orgID,
        {
          content: {
            html: content?.html || "",
            css: content?.css || "",
            headContent: content?.headContent || "",
          },
        },
        assetResp || [],
        initExtData,
        refetchCampaign,
        refetchAllCampaigns
      );
      // Extend the canvas settings
      const canvasObj = {
        ...config.canvas,
        styles: canvasData?.styles || [],
        scripts: canvasData?.scripts || [],
      };
      // Initialize GrapesJS editor
      const editorInstance = grapesjs.init({
        ...config,
        canvas: canvasObj,
      });
      setEditor(editorInstance);
      // Register plugins and extensions
      addCommands(editorInstance);
      actionEvents(editorInstance);
      addRTE(editorInstance);
      customPlugin(editorInstance);
      imageUploader(editorInstance);
      // Load content into the editor if available
      if (content?.html && content?.css) {
        editorInstance.setComponents(content.html.replace(/\\/g, ""));
        editorInstance.setStyle(content.css.replace(/\\/g, ""));
      }

      localStorage.setItem("isGetPageTemplate", "true");
      // Scroll to selected component smoothly
      const canvas = editorInstance.Canvas;
      const selected = editorInstance.getSelected();
      canvas.scrollTo(selected, { behavior: "smooth" });
      canvas.scrollTo(selected, { force: true });
    } catch (error) {
      console.error("Error loading Campaign GrapesJS:", error);
    } finally {
      setIsEditorLoading(false);
      setShowIsLoading(false);
    }
  };

  const addRTE = (editor: Editor) => {
    const rte = editor.RichTextEditor;

    // Add text transformation options to RTE toolbar (Uppercase)
    rte.add("uppercase", {
      icon: `<img src=${UpperCaseIcon} alt="Title Case" style="width:26px; height:26px;" />`,
      attributes: { title: "Upper Case" },
      result: (rte: any) => {
        transformSelection(rte, (text: string) => text.toUpperCase()); // Apply uppercase
      },
    });

    // Add text transformation options to RTE toolbar (Lowercase)
    rte.add("lowercase", {
      icon: `<img src=${LowerCaseIcon} alt="Lower Case" style="width:22px; height:22px;" />`,
      attributes: { title: "Lower Case" },
      result: (rte: any) => {
        transformSelection(rte, (text: string) => text.toLowerCase());
      },
    });

    // Add text transformation options to RTE toolbar (Title Case)
    rte.add("titlecase", {
      icon: `<img src=${TitleCaseIcon} alt="Title Case" style="width:26px; height:26px;" />`,
      attributes: { title: "Title Case" },
      result: (rte: any) => {
        transformSelection(rte, toTitleCase);
      },
    });
  };

  // Commands to add to GrapesJS
  const addCommands = (editor: Editor) => {
    const commands = editor.Commands;
    commands.getAll();
    [
      { device: "Mobile", size: "set-device-sm" },
      { device: "Tablet", size: "set-device-md" },
      { device: "Desktop", size: "set-device-lg" },
    ].forEach((item) => {
      commands.add(item.size, {
        run(editor) {
          editor.setDevice(item.device);
          const button = editor.Panels.getButton(
            "panel-switcher1",
            item.device.toLowerCase()
          );
          if (button)
            button.set("attributes", { style: "background: #edeff0;" });
        },
        stop(editor) {
          const button = editor.Panels.getButton(
            "panel-switcher1",
            item.device.toLowerCase()
          );
          if (button)
            button.set("attributes", { style: "background: initial;" });
        },
      });
    });

    commands.add("navigate-back", {
      run() {
        navigate(goBackURL());
      },
    });

    commands.add("custom-clear-canvas", {
      run(editor) {
        const confirmed = window.confirm(
          "Are you sure you want to clear the canvas?"
        );

        if (confirmed) {
          canvasClear(editor);
          localStorage.setItem("initialized", "true");
          campaignInit(editor);
        }
      },
    });

    commands.add("open-assset-manager", {
      run(editor) {
        editor.runCommand("core:open-assets");
      },
    });
  };

  // Image uploader configuration
  const imageUploader = (editor: Editor) => {
    const { Modal } = editor;

    editor.on("asset:upload:start", () => {
      let dots = 0;
      const maxDots = 3;

      Modal.setTitle("Uploading Images");

      // Interval to animate dots
      const interval = setInterval(() => {
        dots = (dots + 1) % (maxDots + 1); // Cycles between 0-3 dots
        Modal.setTitle(`Uploading Images${".".repeat(dots)}`);
      }, 500);

      const clearAndSetTitle = (message: string) => {
        clearInterval(interval);
        Modal.setTitle(message);

        // After 3 seconds, revert to default title
        setTimeout(() => {
          Modal.setTitle("Select Image");
        }, 3000);
      };

      editor.on("asset:upload:end", () => {
        clearAndSetTitle("Uploaded successfully!");
      });

      editor.on("asset:upload:error", () => {
        clearAndSetTitle("Upload failed!");
      });
    });
  };

  const customPlugin = (editor: Editor) => {
    const block = editor.Blocks.get("header-block-4");

    if (block) {
      editor.Blocks.remove(block);
    }
  };

  // component and canvas action events
  const actionEvents = (editor: Editor) => {
    editor.on("component:selected", () => {
      setBuilder((prevState) => ({ ...prevState, panelRight: true }));
    });

    editor.on("component:deselected", () =>
      setBuilder((prevState) => ({ ...prevState, panelRight: false }))
    );

    editor.on("run:preview", () => {
      editor.stopCommand("sw-visibility");
      $(".panel__top").hide();
      $(".panel__right").hide();
      $(".blocks-wrapper").hide();
      $(".editor-row").css("height", "100vh");
      $("#gjs").css("padding", "0");
      $(".overlay-arrowright-btn").hide();
      $(".overlay-arrowleft-btn").hide();
    });

    editor.on("stop:preview", () => {
      editor.runCommand("sw-visibility");
      $(".panel__top").show();
      $(".panel__right").show();
      $(".blocks-wrapper").show();
      $(".editor-row").css("height", "90vh");
      $("#gjs").css("padding", "0.5rem");
      setBuilder({ panelLeft: true, panelRight: true });
    });

    // Removing image from the Manager
    editor.on("asset:remove", async (asset) => {
      const assetId = asset.attributes.id;
      if (!assetId) return;
      const { Modal } = editor;
      let dots = 0;
      const maxDots = 3;

      // Interval to animate dots
      const interval = setInterval(() => {
        dots = (dots + 1) % (maxDots + 1);
        Modal.setTitle(`Removing Image${".".repeat(dots)}`);
      }, 500);

      const clearAndSetTitle = (message: string) => {
        clearInterval(interval);
        Modal.setTitle(message);

        setTimeout(() => {
          Modal.setTitle("Select Image");
        }, 3000);
      };

      const resp = await deleteBuilderFile.mutateAsync(assetId);
      const status = 200;

      if (
        resp &&
        (resp as any).message === "Builder upload deleted successfully"
      )
        clearAndSetTitle("Removed successfully!");

      if (
        (resp && (resp as any).message === "Something went wrong") ||
        status >= 300
      )
        clearAndSetTitle("Remove failed!");
    });

    // Ensure all categories are collapsed
    editor.BlockManager.getCategories().forEach((category) => {
      category.set("open", false);
    });

    // Listen for when the Rich Text Editor is enabled
    editor.on("rte:enable", () => {
      const rteToolbar =
        document.querySelector<HTMLElement>(".gjs-rte-toolbar");
      if (rteToolbar) {
        // Adjust position if overflowing
        adjustRtePosition();
      }
    });

    // Editor is loaded and Rendered to the Canvas
    editor.onReady(async () => {
      try {
        const initTempData = await initialTemplateLoad();
        if (!initTempData) campaignInit(editor);

        // Lock the specific element (MailRion bottom tag)
        const wrapper = editor.getWrapper();

        if (wrapper) {
          const table = wrapper.find(".blk_footer")[0];
          if (table)
            table.set({
              locked: true,
              selectable: false,
              hoverable: false,
              highlightable: false,
              layerable: false,
            });
        }

        // Check if Page Exist Remotely and then Load
        const getPageTemplate = localStorage.getItem("isGetPageTemplate");
        if (getPageTemplate === "true") return;

        localStorage.setItem("initialized", "false");

        const screenshotBlob = await captureScreenshot();
        const response = await fetch("/placeholder.png");
        const altscreenshotBlob = await response.blob();
        const screenshot = screenshotBlob || altscreenshotBlob;
        const projectData = editor.getProjectData();

        // Initialize ProjectData
        const storeData = await editor.StorageManager.store({
          ...projectData,
          userId: user.id,
          campaignId,
          screenshot,
          headContent: "",
        });

        if (!storeData) return navigate(goBackURL());
      } catch (error) {
        console.error("Failed to save editor state:", error);
      }
    });

    // Storage Event
    editor.on("storage:start:store", async () => {
      setStoreSaved((prevState) => ({
        isSaving: true,
        isError: { ...prevState.isError },
      }));
    });

    editor.on("storage:after", () => {
      setTimeout(() => {
        setStoreSaved({
          isSaving: false,
          isError: { load: false, store: false },
        });
      }, 5000);
    });

    editor.on("storage:error:store", () => {
      setStoreSaved({
        isSaving: false,
        isError: { store: true, load: false },
      });
    });

    editor.on("storage:error:load", () => {
      setStoreSaved({
        isSaving: false,
        isError: { store: false, load: true },
      });
    });
  };

  // Cleanup effect
  useEffect(() => {
    return () => {
      if (editor) {
        editor.destroy();
      }
    };
  }, [editor]);

  // Initial load effect
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      loadGrapesJs().catch((error) => {
        console.error("Failed to initialize GrapesJS:", error);
      });
    }
  }, []); // Remove editor dependency

  const sendTestEmail = async () => {
    try {
      const campaign = await campaignDB.get(`mlrCampaign-${campaignId}`);
      if (editor && campaign) {
        const content = `
<!DOCTYPE html>
<html>
  <head>
    <style type="text/css">
    ${editor.getCss()?.trim()}
    </style>
  </head>
${editor.getHtml().trim()}
</html>`;

        const formData = new FormData();
        formData.append("to", JSON.stringify([textValue.To]));
        formData.append("subject", textValue.Subject);
        formData.append("message", inlineStyles(content.trim()));

        setIsLoading(true);

        await adminCompose.mutateAsync({
          orgID: orgID as string,
          userID: primaryMember.id,
          mail: {
            to: JSON.parse(formData.get("to") as string),
            subject: formData.get("subject") as string,
            message: formData.get("message") as string,
            attachment: [],
          },
        });
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
    }
  };

  return (
    <div className="custom-editor-page">
      <PanelTop
        campaignName={campaignName}
        isSaving={isSaving}
        showIsLoading={showIsLoading}
        isLoadingUpd={isLoadingUpd}
        isError={isError}
        handleOnSave={handleOnSave}
        handleOnDone={handleOnDone}
      />
      <div className="editor-row">
        {/* Overlay Arrow Left Expand Button */}
        <div
          className="overlay-arrowleft-btn"
          title="Expand"
          style={{ display: builder.panelLeft ? "none" : "block" }}
          onClick={() => handleOpen("panelLeft")}
        >
          <IoIosArrowForward size={20} />
        </div>

        {/* Overlay Arrow Right Expand Button */}
        <div
          className="overlay-arrowright-btn"
          title="Expand"
          style={{ display: builder.panelRight ? "none" : "block" }}
          onClick={() => handleOpen("panelRight")}
        >
          <IoIosArrowBack size={20} />
        </div>

        {/* Left Panel */}
        <div
          className={`blocks-wrapper ${isExiting.panelLeft ? "exit" : ""}`}
          style={{ display: builder.panelLeft ? "block" : "none" }}
        >
          <div
            className="close-btn-left"
            onClick={() => handleClose("panelLeft")}
          >
            <IoIosArrowBack size={24} title="Collaspe" />
          </div>
          <div id="blocks" />
        </div>

        {/* Canvas */}
        <div ref={ToCaptureRef} className="editor-canvas">
          {(!editor || isEditorLoading) && (
            <div className="loader">
              <ButtonSpinner />
            </div>
          )}
          <div
            id="gjs"
            style={{ display: editor && !isEditorLoading ? "block" : "none" }}
          />
        </div>

        {/* Right Panel */}
        <div
          className={`panel__right ${isExiting.panelRight ? "exit" : ""}`}
          style={{ display: builder.panelRight ? "block" : "none" }}
        >
          <div
            className="close-btn-right"
            onClick={() => handleClose("panelRight")}
          >
            <IoIosArrowForward size={24} title="Collaspe" />
          </div>
          <div className="manager" style={{ width: "70%" }}>
            <span
              className={`${manager.style ? "active" : ""}`}
              onClick={() => handleManager("style")}
              title="Style"
            >
              <MdPalette />
            </span>
            <span
              className={`${manager.layer ? "active" : ""}`}
              onClick={() => handleManager("layer")}
              title="Layer"
            >
              <TbHierarchy2 />
            </span>
            <span
              className={`${manager.email ? "active" : ""}`}
              onClick={() => handleManager("email")}
              title="Email"
            >
              <IoMailOpenSharp />
            </span>
          </div>
          <div className="content">
            <div style={{ display: manager.style ? "block" : "none" }}>
              <div id="traits-container" />
              <div className="styles-container" />
            </div>
            <div
              style={{ display: manager.layer ? "block" : "none" }}
              className="layers-container"
            />
            <div
              style={{ display: manager.email ? "block" : "none" }}
              className="emails-container"
            >
              {Object.keys(textValue).map((key, idx) => (
                <div className="div" key={idx}>
                  <InputField
                    label={key}
                    type="text"
                    name={key}
                    value={textValue[key as keyof typeof textValue]}
                    handleChange={handleOnChange}
                    placeholder={key}
                  />
                </div>
              ))}
              <div className="mt-4">
                <Button
                  size="small"
                  className="px-4"
                  text={isLoading ? "Sending..." : "Send Test"}
                  disabled={Object.values(textValue).some(
                    (data) => data === ""
                  )}
                  onClick={sendTestEmail}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(CustomEditorCampaign);
