import { getLandingPageTemplateAPI } from "@/services/landingPage/landingPage-api";
import { useEffect, useState, useRef, memo, useCallback, useMemo } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useGetUserSubdomains } from "@/services/subdomain/use-subdomain";
import { UpperCaseIcon, LowerCaseIcon, TitleCaseIcon } from "@/assets";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { GrapesjsPageConfig } from "@/components/CustomEditor/config";
import { MdOutlineErrorOutline, MdPalette } from "react-icons/md";
import { templateData, TemplateEntry } from "@/templates";
import { toTitleCase, transformSelection } from "@/helpers";
import usePageMetadata from "@/components/UsePageMetadata";
import PublishModal from "@/components/PublishModal";
import { contentHTML } from "@/helpers/content.helper";
import ButtonSpinner from "@/components/ButtonSpiner";
import {
  useGetAllLandingPages,
  useGetLandingPageTemplate,
} from "@/services/landingPage/use-landingPage";
import {
  useDeleteBuilderFile,
  useGetAllBuilderUpload,
} from "@/services/builderUpload/use-builderUpload";
import { BsArrowRepeat } from "react-icons/bs";
import { useUtil } from "@/context/UtilProvider";
import { useUser } from "@/context/AppProvider";
import grapesjs, { Editor } from "grapesjs";
import "grapesjs/dist/css/grapes.min.css";
import { GrTasks } from "react-icons/gr";
import html2canvas from "html2canvas";
import {
  dbOptions,
  IndexedDBCrud,
  IPageIndexedDB,
  ManagerState,
} from "@/helpers/indexedbd.helper";
import $ from "jquery";
import "./styles.scss";
import Button from "@/components/Button";

// Add interface for PanelTop props
interface PanelTopProps {
  pageName: string | null;
  isSaving: boolean;
  showIsLoading: boolean;
  isLoadingUpd: boolean;
  isError: {
    load: boolean;
    store: boolean;
  };
  errorLoading: boolean;
  isLoadingPage: boolean;
  handleOnSave: () => Promise<void>;
  handleOnDone: () => Promise<void>;
  publishPage: () => void;
}

// Memoized components
const PanelTop = memo(function PanelTop({
  pageName,
  isSaving,
  showIsLoading,
  isLoadingUpd,
  isError,
  errorLoading,
  isLoadingPage,
  handleOnSave,
  handleOnDone,
  publishPage,
  isPublished,
  onUpdatePublish,
  isUpdatingPublish,
}: PanelTopProps & {
  isPublished?: boolean;
  onUpdatePublish?: () => void;
  isUpdatingPublish?: boolean;
}) {
  return (
    <div className="panel__top">
      <div>
        <h5 className="page_title">{pageName || "PageName"}</h5>
        <div className="panel__switcher"></div>
      </div>
      <div className="gjs-panel-action-buttons">
        <div className="views-actions"></div>
      </div>
      <div className="panel-action">
        {(isSaving || (isLoadingPage && showIsLoading)) && !isLoadingUpd && (
          <div className="saving">
            <BsArrowRepeat fontSize={18} />{" "}
            <span>{isSaving ? "Saving..." : "Loading..."}</span>
          </div>
        )}
        {(isError.load || isError.store || errorLoading) && (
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
          text={
            isLoadingPage || isLoadingUpd || isSaving ? "Updating..." : "Save"
          }
          loading={isLoadingPage || isLoadingUpd || isSaving}
          onClick={handleOnSave}
        />
        <Button
          size="small"
          text={isLoadingUpd || isSaving ? "Updating" : "Done"}
          variant="outline"
          loading={isLoadingUpd || isSaving}
          onClick={handleOnDone}
        />
        {isPublished ? (
          <Button
            size="small"
            text={isUpdatingPublish ? "Updating..." : "Update Publish"}
            loading={isUpdatingPublish}
            disabled={isUpdatingPublish || isLoadingUpd || isSaving}
            onClick={onUpdatePublish}
          />
        ) : (
          <Button
            size="small"
            text={isUpdatingPublish ? "Publishing..." : "Publish"}
            loading={isUpdatingPublish}
            disabled={isUpdatingPublish || isLoadingUpd || isSaving}
            onClick={publishPage}
          />
        )}
      </div>
    </div>
  );
});

const CustomEditorPage: React.FC = () => {
  // Memoized selectors
  const { template, step, setTemplate, setToggleStep } = useUtil();
  const { user } = useUser();

  // State management
  const [manager, setManager] = useState<ManagerState>({
    style: true,
    layer: false,
    email: false,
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
  const [storeSaved, setStoreSaved] = useState({
    isSaving: false,
    isError: {
      store: false,
      load: false,
    },
  });
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const [publishedUrl, setPublishedUrl] = useState<string | undefined>(
    undefined
  );
  const [isUpdatingPublish, setIsUpdatingPublish] = useState(false);
  const [showUpdatePublishModal, setShowUpdatePublishModal] = useState(false);

  // React Query hooks replacing Redux services (declare without param-dependent hooks here)
  const { data: builderUploads } = useGetAllBuilderUpload();
  const deleteBuilderFile = useDeleteBuilderFile();

  // Refs
  const isInitialMount = useRef(true);
  const ToCaptureRef = useRef<HTMLDivElement>(null);

  // Hooks
  const navigate = useNavigate();
  const { pageId } = useParams();
  const params = useSearchParams()[0];
  const currentPage = params.get("currentPage");
  const publishModal = params.get("publishModal");

  // Memoized callbacks
  const goBackURL = useCallback(
    () => `/pages/${currentPage || 1}`,
    [currentPage]
  );

  if (!pageId) {
    navigate(goBackURL());
    return;
  }

  // Hooks that depend on params
  const {
    isLoading: isLoadingPage,
    isError: errorLoading,
    refetch: refetchPage,
  } = useGetLandingPageTemplate(pageId!);

  const { refetch: refetchAllPages } = useGetAllLandingPages(1);
  const { data: userSubdomains } = useGetUserSubdomains();

  if (!localStorage.getItem("initialized")) {
    localStorage.setItem("initialized", "false");
  }

  // Memoized values
  const pageDB = useMemo(
    () => new IndexedDBCrud<IPageIndexedDB>(dbOptions),
    []
  );

  const { category, label } = template;

  // Add missing variable declarations
  const pageName = localStorage.getItem("pageName");
  const { isSaving, isError } = storeSaved;

  // Initialize htmlData directly if category and label exist
  const initialHtmlData =
    category && label
      ? (
          templateData as unknown as {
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
        templateData as unknown as {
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

  // Memoized functions
  const captureScreenshot = useCallback(async (): Promise<Blob | null> => {
    if (!editor) return null;

    const html = editor.getHtml();
    const css = editor.getCss();
    const initTempData = await initialTemplateLoad();

    const page = await pageDB.get(`mlrPage-${pageId}`);
    const canvasData = page?.canvasData;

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
  }, [editor, pageId, pageDB]);

  usePageMetadata({
    title: "Create pages",
    description: "Develop your pages with ease using our custom editor.",
  });

  // Memoize handlers that depend on state
  const handleOnSave = useCallback(async () => {
    if (!editor) return;
    await updatePageDataToDB(editor);
  }, [editor]);

  const handleOnDone = useCallback(
    async (isSave = true) => {
      if (editor) {
        if (isSave) {
          await updatePageDataToDB(editor);
        }
        navigate(goBackURL());

        if (step[1]) {
          setToggleStep(1);
        }

        if (step[2]) {
          setToggleStep(2);
        }
      }

      if (category && label) {
        localStorage.setItem("category", JSON.stringify(null));
        localStorage.setItem("label", JSON.stringify(null));
        setTemplate({ category: null, label: null });
      }

      Object.keys(sessionStorage).forEach((key) => {
        if (key.startsWith("pages-") || key.startsWith("meta-")) {
          sessionStorage.removeItem(key);
        }
      });
    },
    [editor, navigate, goBackURL, step, category, label]
  );

  const updatePageDataToDB = async (editor: Editor) => {
    setIsLoadingUpd(true);
    setShowIsLoading(false);

    try {
      // Extract HTML, CSS, and project data with null checks
      const html = editor.getHtml()?.trim() || "";
      const css = editor.getCss()?.trim() || "";
      const projectData = editor.getProjectData() || {};
      const pageTemplateData = await getLandingPageTemplateAPI(pageId);

      // Fetch API response for Page
      const resp = pageTemplateData;

      if (!resp) return;

      const page = await pageDB.get(`mlrPage-${pageId ?? ""}`);
      const pageDataResp = resp?.data.attributes;
      const screenshotBlob = await captureScreenshot();
      const response = await fetch("/placeholder.png");
      const altScreenshotBlob = await response.blob();
      const screenshot = screenshotBlob || altScreenshotBlob;

      const blankContent = {
        html: "",
        css: "",
        headContent: "",
      };

      const imageFile = new File([screenshot], "screenshot.png", {
        type: "image/png",
      });
      const blankCanvas = { styles: [], scripts: [] };
      const remotePageContent = pageDataResp?.content ?? blankContent;
      const remotePageCanvas = pageDataResp?.canvasData ?? blankCanvas;
      const content = remotePageContent || page?.content || blankContent;
      const canvasData = page?.canvasData || remotePageCanvas || blankCanvas;
      const storeData = await editor.StorageManager.store({
        ...projectData,
        userId: user.id,
        pageId,
        screenshot: imageFile,
        canvasData,
        isInitialSave: !!pageDataResp?.pageId,
        headContent: content?.headContent || "",
      });
      const {
        headContent = "",
        isInitialSave = false,
        screenshot: scr,
        ...rest
      } = storeData || {};

      if (!storeData) return;

      const pageID = `mlrPage-${pageId}`;
      await pageDB.update(pageID, {
        ...(rest as IPageIndexedDB),
        content: {
          html: html || "",
          css: css || "",
          headContent: content?.headContent || "",
        },
      });
    } catch (error) {
      console.error("Error updating data to DB:", error);
    } finally {
      setIsLoadingUpd(false);
    }
  };

  const handleUpdatePublish = async () => {
    if (!editor) return;
    // Save latest changes then navigate to the live subdomain
    await updatePageDataToDB(editor);
    if (isPublished && publishedUrl) {
      window.open(publishedUrl, "_blank");
      return;
    }
    // If not previously published, open modal to publish
    setShowUpdatePublishModal(true);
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

  const pageInit = (editor: Editor) => {};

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
        await loadSubsequentPageGrapesJs();
        return;
      }

      const initTempData = await initialTemplateLoad();
      const campaign = await pageDB.get(`mlrCampaign-${pageId}`);
      const canvasData = campaign?.canvasData;
      const assetResp = builderUploads?.data;

      const initExtData = {
        styles: initTempData?.externalLinks || [],
        scripts: initTempData?.externalScripts || [],
      };

      const config = GrapesjsPageConfig(
        user.id,
        pageId || "",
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
        refetchPage,
        refetchAllPages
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
    }
  };

  // Handle Subsequent Data and Page Loading
  const loadSubsequentPageGrapesJs = async () => {
    try {
      setIsEditorLoading(true);

      // Fetch the API response for page
      const pageTemplateData = await getLandingPageTemplateAPI(pageId);
      const resp = pageTemplateData;
      const page = await pageDB.get(`mlrPage-${pageId ?? ""}`);
      const assetResp = builderUploads?.data;

      if (!resp) {
        navigate(goBackURL());
        return;
      }

      // Extract attributes safely
      const pageData = resp.data?.attributes ?? {};
      const remoteCanvas = pageData.canvasData;
      const remoteContent = pageData.content;
      const canvasData = page?.canvasData ||
        remoteCanvas || { scripts: [], styles: [] };
      const content = remoteContent ||
        page?.content || { html: "", css: "", headContent: "" };

      // Initialize external styles and scripts
      const initExtData = {
        styles: canvasData?.styles || [],
        scripts: canvasData?.scripts || [],
      };

      // Configure GrapesJS
      const config = GrapesjsPageConfig(
        user.id,
        pageId || "",
        {
          content: {
            html: content?.html || "",
            css: content?.css || "",
            headContent: content?.headContent || "",
          },
        },
        assetResp || [],
        initExtData,
        refetchPage,
        refetchAllPages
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

      console.log("CONTENT <===> ", content);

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
      console.error("Error loading Page GrapesJS:", error);
    } finally {
      setIsEditorLoading(false);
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
        if (!initTempData) pageInit(editor);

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
        const page = await pageDB.get(`mlrPage-${pageId}`);

        const imageFile = new File([screenshot], "screenshot.png", {
          type: "image/png",
        });

        // Initialize ProjectData
        const storeData = await editor.StorageManager.store({
          ...projectData,
          userId: user.id,
          pageId,
          screenshot: imageFile,
          isInitialSave: !!page,
          headContent: "",
        });

        if (!storeData) {
          return navigate(goBackURL());
        }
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

  useEffect(() => {
    if (publishModal === "1") {
      setShowPublishModal(true);
    }
  }, [publishModal]);

  useEffect(() => {
    const checkPublished = async () => {
      if (!pageId) return;
      const resp = userSubdomains;
      if (resp && resp.subdomain) {
        const found = resp.subdomain.find(
          (item: any) => item.attributes.pageId === pageId
        );
        if (found) {
          setIsPublished(true);
          setPublishedUrl(`https://${found.attributes.subdomain}.mailrion.net`);
        } else {
          setIsPublished(false);
          setPublishedUrl(undefined);
        }
      }
    };
    checkPublished();
  }, [pageId, userSubdomains]);

  return (
    <div className="custom-editor-page">
      <PanelTop
        pageName={pageName}
        isSaving={isSaving}
        showIsLoading={showIsLoading}
        isLoadingUpd={isLoadingUpd}
        isError={isError}
        errorLoading={errorLoading}
        isLoadingPage={isLoadingPage}
        handleOnSave={handleOnSave}
        handleOnDone={handleOnDone}
        publishPage={() => {
          setShowPublishModal(true);
        }}
        isPublished={isPublished}
        onUpdatePublish={handleUpdatePublish}
        isUpdatingPublish={isUpdatingPublish}
      />
      {/* Publish Modal */}
      <PublishModal
        isOpen={showPublishModal}
        onClose={() => setShowPublishModal(false)}
        pageId={pageId || ""}
        onSave={handleOnSave}
        isSavingBeforePublish={isLoadingUpd}
      />
      {/* Publish Modal for Update Publish */}
      <PublishModal
        isOpen={showUpdatePublishModal}
        onClose={() => setShowUpdatePublishModal(false)}
        pageId={pageId || ""}
        onSave={handleOnSave}
        isSavingBeforePublish={isLoadingUpd}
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
          <div className="manager" style={{ width: "50%" }}>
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
              <GrTasks />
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(CustomEditorPage);
