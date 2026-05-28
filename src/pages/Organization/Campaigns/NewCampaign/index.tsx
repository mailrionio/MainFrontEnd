import SkeletonNewCampaign from "@/components/SkeletonLoaders/SkeletonNewCampaign";
import { FiSave } from "react-icons/fi";
import html2canvas from "html2canvas";
import {
  Navigate,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";

// Components
import HeadingEffect from "@/components/TransitionEffects/Heading";
import usePageMetadata from "@/components/UsePageMetadata";
import InputField from "@/components/InputField";
import EmailTemplatesModal from "../EmailTemplatesModal";
import ButtonSpinner from "@/components/ButtonSpiner";
import UseAiPrompt from "@/components/UseAiPrompt";
import ScheduleCampaign from "../ScheduleCampaign";

// Assets
import ideaIcon from "@/assets/idea.svg";
import { LandscapePlaceholder } from "@/assets";

// Helpers
import { contentHTML } from "@/helpers/content.helper";
import { extractRionContent, stripQuotes } from "@/helpers/strip";
import { IGrapesCanvas } from "@/components/CustomEditor/config";
import { useViewOrganizationLists } from "@/services/listManagement/use-list";
import {
  CampaignPayload,
  ICampaignData,
} from "@/services/campaign/campaign-interfaces";
import { useOrganizationContext } from "@/context/OrganizationContext";
import TextEditor from "@/components/TextEditor/Editor";
import { IoArrowBackOutline } from "react-icons/io5";
import { IoMdTime } from "react-icons/io";
import { inlineHTMLContent } from "@/helpers/inline.styling";
import { flattenArray } from "@/helpers/flat.array";
import { useUtil } from "@/context/UtilProvider";
import { useUser } from "@/context/AppProvider";
import {
  usePublishCampaign,
  useShowCampaignIndex,
  useUpdateCampaign,
  useViewCampaigns,
} from "@/services/campaign/use-campaign";
import { MdClose } from "react-icons/md";
import { baseURL } from "@/helpers";
import {
  IndexedDBCrud,
  ICampaignDB,
  dbCampaignOpts,
} from "@/helpers/indexedbd.helper";
import { toast } from "sonner";
import "./new-campaign.scss";
import {
  ChangeEvent,
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";

// Types
export interface CampaignFormData {
  campaignName: string;
  subject: string;
}

export const parseHtmlForUnsubscribe = (htmlStr: string) => {
  if (!htmlStr) return htmlStr;
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlStr, "text/html");
    const links = doc.querySelectorAll("a");
    let modified = false;

    links.forEach((link) => {
      const text = link.textContent?.trim().toLowerCase();
      if (text === "Unscribed" || text === "Unsubscribe") {
        link.href = `${window.location.origin}/unsubscribe/{{list_id}}/{{contact_id}}`;
        modified = true;
      }
    });

    if (!modified) return htmlStr;

    if (htmlStr.toLowerCase().includes("<html")) {
      return doc.documentElement.outerHTML;
    }
    return doc.body.innerHTML;
  } catch (err) {
    console.error("Error parsing HTML for unsubscribe shortcode", err);
    return htmlStr;
  }
};

const NewCampaign = () => {
  const { id, campaignId } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // State
  const [isSchedule, setIsSchedule] = useState(false);
  const [formData, setFormData] = useState<CampaignFormData>({
    campaignName: "",
    subject: "",
  });

  const [textEditorValue, setTextEditorValue] = useState<string>("");
  const [list, setList] = useState<string[]>([]);
  const [campaign, setCampaign] = useState<ICampaignDB>();
  const [ifrLoading, setIFRLoading] = useState(true);
  const [useAIGen, setUseAIGen] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);
  const [isGoingBack, setIsGoingBack] = useState(false);
  const [campaignStatus, setCampaignStatus] = useState<string>("saved");
  const showModal = searchParams.get("modal") === "true";
  const page = searchParams.get("page") || "1";
  const isEditMode = localStorage.getItem("editCampaign") === "true";
  const campaignDB = useMemo(
    () => new IndexedDBCrud<ICampaignDB>(dbCampaignOpts),
    [],
  );
  const [isSaving, setIsSaving] = useState(false);
  const { mutateAsync: publishCampaignMutate, isPending: isLoading } =
    usePublishCampaign();
  const { mutateAsync: updateCampaignMutate, isPending: isLoadingUpdate } =
    useUpdateCampaign();
  const { user } = useUser();
  const { showBuilder, setShowBuilder } = useUtil();
  const {
    selectedOrganization: { id: orgID },
  } = useOrganizationContext();
  const { data: lists, isLoading: isLoadingList } =
    useViewOrganizationLists(orgID);
  const {
    data: campaignData,
    isLoading: isLoadingCampaign,
    refetch,
  } = useShowCampaignIndex({
    campaign_id: campaignId!,
    organization_id: orgID,
  });
  const { refetch: refetchCampaign } = useViewCampaigns(orgID, +page);

  // Computed values
  const hasContent = useMemo(() => {
    const emailBuilder =
      campaignData?.message?.attributes?.email_builder?.attributes;
    if (!emailBuilder) return false;
    const { content } = emailBuilder;
    const cont = stripQuotes(content);
    return cont.html && cont.html.trim().length > 0;
  }, [campaignData]);

  useEffect(() => {
    const txt = textEditorValue;
    setIsDisabled(
      !formData.campaignName.trim() ||
      !formData.subject.trim() ||
      !String(list).trim() ||
      (showBuilder ? !hasContent : txt === "<p><br></p>" || txt === ""),
    );
  }, [formData, textEditorValue, list, hasContent, showBuilder]);

  useLayoutEffect(() => {
    const getCampaignData = async () => {
      try {
        if (!orgID || !campaignId || !campaignData) return;
        const data = campaignData?.message.attributes;

        const { title, subject, content, lists, status } = data;

        await updateCampaignToDB(data);
        setCampaignStatus(status || "saved");
        setFormData({
          campaignName: stripQuotes(title),
          subject: stripQuotes(subject),
        });

        if (content && !content.endsWith("</html>")) {
          setTextEditorValue(stripQuotes(content));
        }

        setList(stripQuotes(lists));

        const campData = await campaignDB.get(`mlrCampaign-${campaignId}`);
        setCampaign(campData);
      } catch (error) {
        console.error("Error fetching campaign:", error);
        throw error;
      }
    };
    getCampaignData();
  }, [orgID, campaignId, id, navigate, campaignDB, campaignData]);

  const updateCampaignToDB = useCallback(
    async (data: Omit<ICampaignData, "email_builder">) => {
      try {
        const campaignID = `mlrCampaign-${campaignId}`;
        const existingCampaign = await campaignDB.get(campaignID);
        if (!existingCampaign) return false;

        await campaignDB.update(campaignID, {
          ...existingCampaign,
          campaign: data,
        });

        return true;
      } catch (error) {
        console.error("Error updating campaign in DB:", error);
        return false;
      }
    },
    [campaignId, campaignDB],
  );

  const htmlContent = useCallback(() => {
    const emailBuilder =
      campaignData?.message?.attributes?.email_builder?.attributes;
    if (!emailBuilder) return "";
    const { content, canvasData } = emailBuilder;
    if (!content) return "";
    const cont = stripQuotes(content);
    const cvData = stripQuotes(canvasData) as IGrapesCanvas;
    const { html, css } = extractRionContent(`${cont}`);
    const campDataHTML = campaign?.content?.html;
    const campDataCSS = campaign?.content?.css;
    const resultHTML = cont?.html || html || campDataHTML;
    const resultCSS = cont?.css || css || campDataCSS;

    return contentHTML({
      html: resultHTML,
      css: resultCSS,
      dimension: { scale: 1, width: 100, height: 100 },
      canvasData: cvData,
      hideScrollbar: true,
      showScripts: true,
      showXtraStyle: true,
      hideLoader: true,
    }).trim();
  }, [campaignData]);

  const captureScreenshot = useCallback(async (): Promise<Blob | null> => {
    const isBuilder = hasContent && showBuilder;
    const content = isBuilder ? htmlContent() : textEditorValue;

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
        iframe.onload = async () => {
          try {
            const canvas = await html2canvas(iframeDoc.body, {
              useCORS: true,
              allowTaint: false,
              logging: true,
              width: iframe.clientWidth,
              height: iframe.clientHeight,
            });

            canvas.toBlob((blob) => {
              document.body.removeChild(iframe);
              resolve(blob || null);
            }, "image/png");
          } catch (error) {
            console.error("Error capturing screenshot:", error);
            document.body.removeChild(iframe);
            resolve(null);
          }
        };
      } else {
        resolve(null);
      }
    });
  }, [hasContent, showBuilder, htmlContent, textEditorValue]);

  const updateCampaign = useCallback(
    async (showToast = true) => {
      setIsSaving(true);
      const scrshot = await captureScreenshot();
      if (!scrshot) return;

      try {
        const fetchedPlaceholderImg = await fetch("/placeholder.png");
        const plaHolderImg = await fetchedPlaceholderImg.blob();
        const text = textEditorValue;
        const isTxt = text !== "<p><br></p>" && text !== "";
        const isBuilder = hasContent && showBuilder;
        const screenshot = isBuilder ? scrshot : isTxt ? scrshot : plaHolderImg;

        if (!orgID || !campaignId) return;
        localStorage.setItem("campaignSubject", formData.subject.trim());

        const file = new File([screenshot], "screenshot.png", {
          type: "image/png",
        });

        const emailBuilder =
          campaignData?.message?.attributes?.email_builder?.attributes;

        const resp = await updateCampaignMutate({
          name: formData.campaignName.trim(),
          subject: formData.subject.trim(),
          content: parseHtmlForUnsubscribe(text),
          lists: flattenArray(list),
          exclude_lists: [], // Removed flattenArray(excludeList)
          sender_email: user.id,
          sender_name: user.id,
          organization_id: orgID,
          email_builder: emailBuilder as any,
          isBuilder: showBuilder ? 1 : 0,
          screenshot: file,
          organizationID: orgID,
          campaignID: campaignId!,
        });

        const { email_builder, ...rest } = resp.message.attributes;
        await updateCampaignToDB(rest);
        setCampaignStatus("saved");

        // Refetch fresh data for campaign
        refetchCampaign();
        refetch();
        setIsSaving(false);

        if (showToast) toast.success("Campaign saved successfully");
      } catch (error: any) {
        toast.error("Failed to save campaign");
      } finally {
        setIsSaving(false);
      }
    },
    [
      captureScreenshot,
      textEditorValue,
      hasContent,
      showBuilder,
      list,
      // excludeList, // Removed
      user.id,
      orgID,
      campaignId,
      updateCampaignToDB,
      formData,
      campaignData,
    ],
  );

  const publishCampaign = useCallback(async () => {
    const scrshot = await captureScreenshot();
    if (!scrshot) return;

    try {
      const emailBuilder =
        campaignData?.message?.attributes?.email_builder?.attributes;
      const text = textEditorValue;
      const cont = stripQuotes(emailBuilder?.content);
      const { css } = extractRionContent(`${cont}`);
      const eBuilder = {
        assets: [],
        styles: [],
        pages: [],
        symbols: [],
        dataSources: [],
        canvasData: {
          styles: [],
          scripts: [],
        },
        content: JSON.stringify({
          html: parseHtmlForUnsubscribe(inlineHTMLContent(htmlContent()) || ""),
          css: css || "",
        }),
      };

      const fetchedPlaceholderImg = await fetch("/placeholder.png");
      const plaHolderImg = await fetchedPlaceholderImg.blob();
      const isTxt = text !== "<p><br></p>" && text !== "";
      const isBuilder = hasContent && showBuilder;
      const screenshot = isBuilder ? scrshot : isTxt ? scrshot : plaHolderImg;

      if (!orgID || !campaignId) return;
      localStorage.setItem("campaignSubject", formData.subject.trim());

      const file = new File([screenshot], "screenshot.png", {
        type: "image/png",
      });

      let payload: CampaignPayload = {
        name: formData.campaignName.trim(),
        subject: formData.subject.trim(),
        content: parseHtmlForUnsubscribe(text),
        lists: flattenArray(list),
        exclude_lists: [], // Removed flattenArray(excludeList)
        sender_email: user.id,
        sender_name: user.id,
        organization_id: orgID,
        email_builder: eBuilder as any,
        isBuilder: showBuilder ? 1 : 0,
        campaign_id: campaignId!,
        screenshot: file,
      };

      await publishCampaignMutate(payload);

      setCampaignStatus("published");

      // Refetch fresh data for Campaign
      refetchCampaign();
      refetch();
      goBack();
    } catch (error: any) {
      toast.error("Failed to published campaign");
    }
  }, [
    textEditorValue,
    showBuilder,
    list,
    user.id,
    orgID,
    campaignId,
    formData,
    campaignData,
  ]);

  const handleShowBuilder = useCallback((status: boolean) => {
    setIFRLoading(true);
    localStorage.setItem("showBuilder", JSON.stringify(status));
    setShowBuilder(status);
  }, []);

  const handleOnChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const goBack = useCallback(async () => {
    setIsGoingBack(true);
    // Don't save campaign when going back, just navigate
    Object.keys(sessionStorage).forEach((key) => {
      if (key.startsWith("lists-") || key.startsWith("campaigns-")) {
        sessionStorage.removeItem(key);
      }
    });
    navigate(`/${baseURL()}/campaigns`);
    setIsGoingBack(false);
  }, [navigate]);

  if (!campaignId) {
    return <Navigate to={`/organization/${id}/campaigns`} />;
  }

  usePageMetadata({
    title: "Create a new campaign",
    description: "Campaigns are great way to reach wider audience.",
  });

  return (
    <div className="relative h-[calc(100dvh-80px)] overflow-auto">
      {isSchedule && (
        <ScheduleCampaign
          user={user}
          list={list}
          orgID={orgID}
          formData={formData}
          campaignData={campaignData}
          showBuilder={showBuilder}
          campaignId={campaignId}
          textEditorValue={textEditorValue}
          goBack={goBack}
          refetch={refetch}
          htmlContent={htmlContent}
          refetchCampaign={refetchCampaign}
          handleClose={() => setIsSchedule(false)}
          setCampaignStatus={setCampaignStatus}
        />
      )}

      {showModal && (
        <EmailTemplatesModal
          updateCampaign={updateCampaign}
          hasContent={hasContent || false}
          handleClose={() => navigate(-1)}
          campaignName={formData.campaignName}
        />
      )}

      {useAIGen && (
        <UseAiPrompt
          onClose={() => setUseAIGen(false)}
          title="Generate a campaign body"
          promptType="for campaign body"
          samples={[]}
          handleUse={(sample) => setTextEditorValue(sample)}
        />
      )}

      {isLoadingCampaign || isLoadingList ? (
        <SkeletonNewCampaign />
      ) : (
        <>
          {/* ===== Header ===== */}
          <div className="w-full text-gray-900 dark:text-gray-200">
            <HeadingEffect>
              <h2 className="max-w-7xl mx-auto px-4 py-2 text-2xl font-semibold">
                New Campaign
              </h2>
            </HeadingEffect>

            <div className="border-b border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200">
              <div className="max-w-7xl mx-auto flex-wrap flex items-center justify-between px-4 py-2">
                <span
                  onClick={goBack}
                  className="flex items-center cursor-pointer  hover:text-primary"
                >
                  {isGoingBack ? (
                    <span className="-mt-4 mr-2 cursor-not-allowed">
                      <ButtonSpinner title="Please wait" />
                    </span>
                  ) : (
                    <IoArrowBackOutline title="Go back" className="mr-2" />
                  )}
                  <p>Back to Campaigns</p>
                </span>

                <div className="flex items-center justify-between">
                  <div className="border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 overflow-hidden">
                    <div className="flex items-center">
                      {/* Save Button */}
                      <button
                        className="flex items-center justify-center px-4 py-2 text-sm font-medium border-r border-gray-300 dark:border-gray-700 hover:text-primary disabled:hover:text-gray-500 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={() => updateCampaign()}
                        disabled={isSaving || isLoadingUpdate || isLoading}
                      >
                        <FiSave fontSize={17} className="mr-2" />
                        {isSaving || isLoadingUpdate || isLoading
                          ? "Saving..."
                          : "Save"}
                      </button>

                      {/* Schedule Button */}
                      <button
                        className="flex items-center justify-center px-4 py-2 text-sm font-medium border-r border-gray-300 dark:border-gray-700 hover:text-primary disabled:hover:text-gray-500 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={() => setIsSchedule(true)}
                        disabled={isDisabled || isLoading}
                      >
                        <IoMdTime fontSize={20} className="mr-2" />
                        Schedule Post
                      </button>

                      {/* Publish Button */}
                      <button
                        className="flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={isDisabled || isLoading}
                        onClick={publishCampaign}
                      >
                        <div>{isLoading ? "Publishing..." : "Publish Now"}</div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== Form Body ===== */}
          <form className="max-w-7xl mx-auto px-4 py-2 space-y-2">
            <div className="flex items-center gap-2 flex-wrap md:flex-nowrap">
              <InputField
                handleChange={handleOnChange}
                name="campaignName"
                classes=""
                value={formData.campaignName}
                placeholder="Campaign name"
                label="Name"
                required
              />
              <InputField
                handleChange={handleOnChange}
                name="subject"
                classes=""
                value={formData.subject}
                placeholder="Subject"
                label="Subject"
                required
              />
            </div>

            {/* ===== Editor Section ===== */}
            <div>
              <label className="block text-base font-medium text-gray-700 dark:text-gray-300">
                {showBuilder ? "Email Builder" : "Body"}
              </label>

              {showBuilder ? (
                <div className="relative h-[66vh] rounded-2xl overflow-hidden mb-4 mt-2 border border-gray-300 dark:border-gray-700 my-3 hover:border-primary transition">
                  {!hasContent && (
                    <div className="absolute inset-0 cursor-not-allowed bg-gray-100 flex items-center justify-center z-10">
                      <img
                        src={LandscapePlaceholder}
                        alt="img-placeholder"
                        className="object-contain opacity-20"
                      />
                    </div>
                  )}
                  {ifrLoading && (
                    <div className="absolute inset-0 flex justify-center items-center z-20">
                      <ButtonSpinner />
                    </div>
                  )}
                  <iframe
                    srcDoc={inlineHTMLContent(htmlContent())}
                    className="w-full h-full border-0"
                    onLoad={() => setIFRLoading(false)}
                  />
                </div>
              ) : (
                <div className="relative mb-4 mt-2 rounded-2xl overflow-hidden outline-1 outline-gray-300 dark:outline-gray-700 hover:outline-primary focus-within:outline-primary transition">
                  {textEditorValue && isEditMode && (
                    <TextEditor
                      value={textEditorValue}
                      onChange={setTextEditorValue}
                    />
                  )}
                  {!textEditorValue && isEditMode && (
                    <TextEditor
                      value={textEditorValue}
                      onChange={setTextEditorValue}
                    />
                  )}
                  {textEditorValue && !isEditMode && (
                    <TextEditor
                      value={textEditorValue}
                      onChange={setTextEditorValue}
                    />
                  )}
                  {!textEditorValue && !isEditMode && (
                    <TextEditor
                      value={textEditorValue}
                      onChange={setTextEditorValue}
                    />
                  )}
                </div>
              )}

              {/* ===== Body Generators ===== */}
              <div className="flex flex-wrap w-max">
                {showBuilder ? (
                  <div className="flex flex-wrap gap-2">
                    <div
                      className="inline-flex items-center justify-center h-9 px-4 bg-orange-100 text-gray-700 rounded-full cursor-pointer hover:bg-orange-200 transition"
                      onClick={() => handleShowBuilder(false)}
                    >
                      Use Email Body
                    </div>
                    <div
                      className="inline-flex items-center justify-center h-9 px-4 bg-orange-100 text-gray-700 rounded-full cursor-pointer hover:bg-orange-200 transition"
                      onClick={() =>
                        setSearchParams({ modal: "true", orgsNum: orgID })
                      }
                    >
                      Edit Builder
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    <div
                      className="inline-flex items-center justify-center h-9 px-4 bg-orange-100 text-gray-700 rounded-full cursor-pointer hover:bg-orange-200 transition"
                      onClick={() => setUseAIGen(true)}
                    >
                      Generate body with AI
                      <img
                        src={ideaIcon}
                        alt="Idea Icon"
                        className="ml-2 w-4 h-4"
                      />
                    </div>
                    <div
                      className="inline-flex items-center justify-center h-9 px-4 bg-orange-100 text-gray-700 rounded-full cursor-pointer hover:bg-orange-200 transition"
                      onClick={() => handleShowBuilder(true)}
                    >
                      Use Email Builder
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* ===== List Selection ===== */}
            <div className="w-full my-4">
              <label
                htmlFor="lists"
                className="block text-base font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                List<span className="text-red-500">*</span>
              </label>

              <div className="min-h-15 border border-gray-300 dark:border-gray-600 rounded-lg p-2">
                <div className="flex flex-wrap gap-2 mb-2">
                  {list.map((id) => (
                    <span
                      key={id}
                      className="bg-gray-100 dark:bg-gray-600 rounded-full px-3 py-1 flex items-center text-sm text-gray-700 dark:text-gray-200"
                    >
                      {lists?.data.find((item) => item.id === id)?.attributes
                        .campaign_title || id}
                      <button
                        type="button"
                        title="Remove"
                        className="ml-2 text-primary hover:text-primary-dark font-bold cursor-pointer transition"
                        onClick={() =>
                          setList(list.filter((val) => val !== id))
                        }
                        aria-label={`Remove ${id}`}
                      >
                        <MdClose />
                      </button>
                    </span>
                  ))}
                </div>

                <select
                  name="lists"
                  id="lists"
                  value=""
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val && !list.includes(val)) setList([...list, val]);
                  }}
                  className="w-full min-h-8.5 dark:text-gray-200 placeholder:text-gray-500 dark:placeholder:text-gray-300 bg-transparent border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 text-gray-700 focus:outline-none focus:border-primary hover:border-primary focus:ring-0 transition"
                >
                  <option
                    value=""
                    disabled
                    className="dark:bg-gray-900 dark:disabled:bg-gray-900"
                  >
                    Select list(s)
                  </option>
                  {lists?.data
                    .filter((item) => !list.includes(item.id))
                    .map((item) => (
                      <option
                        value={item.id}
                        key={item.id}
                        className="dark:bg-gray-900"
                      >
                        <div className="hover:bg-primary! w-full h-full border border-r-emerald-500">
                          {item.attributes.campaign_title}
                        </div>
                      </option>
                    ))}
                </select>
              </div>
            </div>
          </form>
        </>
      )}
    </div>
  );
};

export default memo(NewCampaign);
