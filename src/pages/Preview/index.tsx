import { emailTempData, templateData, TemplateEntry } from "@/templates";
import React, { useState, memo, useRef, useEffect } from "react";
import { MdKeyboardBackspace } from "react-icons/md";
import { useUtil } from "@/context/UtilProvider";
import {
  useCreateLandingPage,
  useCreateLandingPageDetails,
} from "@/services/landingPage/use-landingPage";
import Button from "@/components/Button";
import { BiHide } from "react-icons/bi";
import {
  dbCampaignOpts,
  ICampaignDB,
  IndexedDBCrud,
} from "@/helpers/indexedbd.helper";
import {
  Link,
  Navigate,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";

const Preview: React.FC = () => {
  const [deviceWidth, setDeviceWidth] = useState(0);
  const [showPanel, setShowPanel] = useState(true);
  const [iframeWidth, setIframeWidth] = useState<number | string>("100%");
  const containerRef = useRef<HTMLDivElement>(null);
  const [iframeLoading, setIframeLoading] = useState(true);
  const { mutateAsync } = useCreateLandingPage();
  const { mutateAsync: createPageDetails } = useCreateLandingPageDetails();
  const [isLoading, setIsLoading] = useState(false);
  const { category, label } = useParams();
  const param = useSearchParams()[0];
  const campaignDB = new IndexedDBCrud<ICampaignDB>(dbCampaignOpts);
  const campaignId = param.get("campaignId");
  const currentPage = param.get("currentPage");
  const cmpId = `mlrCampaign-${campaignId}`;
  const orgsId = param.get("orgsId");
  const orgsNum = param.get("orgsNum");
  const navigate = useNavigate();
  const {
    initPage,
    pageName,
    isCampaign,
    setIsCampaign,
    setTemplate,
    setToggleStep,
  } = useUtil();

  // Calculate iframe width based on deviceWidth and container size
  useEffect(() => {
    if (deviceWidth !== 0) {
      // Tablet or Mobile: use specific device width (animate to pixel value)
      setIframeWidth(deviceWidth);
      return;
    }

    // Desktop mode: use container width
    const updateWidth = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        setIframeWidth(width);
      }
    };

    // Initial update
    updateWidth();

    // Use ResizeObserver to watch container size changes
    let resizeObserver: ResizeObserver | null = null;

    // Set up observer after DOM is ready
    const rafId = requestAnimationFrame(() => {
      if (containerRef.current && deviceWidth === 0) {
        resizeObserver = new ResizeObserver(() => {
          updateWidth();
        });
        resizeObserver.observe(containerRef.current);
      }
    });

    // Also listen to window resize as fallback
    window.addEventListener("resize", updateWidth);

    return () => {
      cancelAnimationFrame(rafId);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      window.removeEventListener("resize", updateWidth);
    };
  }, [deviceWidth, showPanel]);

  if (!category || !label) {
    return (
      <Navigate
        to={
          isCampaign
            ? `/organization/${orgsId}/new-campaign?modal=true`
            : `/pages/${currentPage || "1"}`
        }
      />
    );
  }

  const tempData = (
    (isCampaign ? emailTempData : templateData) as unknown as {
      [key: string]: Record<string, TemplateEntry>;
    }
  )[category][label];

  const htmlData: { [key: string]: string } = tempData.content;

  const createPage = async (category?: string, label?: string) => {
    setIsLoading(true);
    if (pageName === "") {
      setIsLoading(false);
      return;
    }
    try {
      const resp = await mutateAsync(pageName.trim());
      if (
        !resp ||
        typeof resp !== "object" ||
        !("Pages" in resp) ||
        !resp.Pages
      ) {
        setIsLoading(false);
        return;
      }
      const page = resp.Pages;
      const pageId = page?.id;
      const fetchedPlaceholderImg = await fetch("/placeholder.png");
      const placeholderImg = await fetchedPlaceholderImg.blob();
      const screenshot = new File([placeholderImg], "screenshot.png", {
        type: "image/png",
      });

      const payload = {
        pageId,
        canvasData: {
          styles: [],
          scripts: [],
        },
        assets: [
          {
            type: "",
            src: "",
            unitDim: "",
            height: 0,
            width: 0,
          },
        ],
        styles: [],
        pages: [
          {
            frames: [
              {
                component: [{}],
                id: "",
              },
            ],
            type: "",
            id: "",
          },
        ],
        content: {
          html: "",
          css: "",
        },
        symbols: [],
        dataSources: [],
        screenshot,
      };

      // Create Page with Default Details
      const data = await createPageDetails(payload);

      if (!data.Pages) {
        setIsLoading(false);
        return;
      }

      setToggleStep(1);
      setIsCampaign(false);
      localStorage.setItem("initialized", "true");
      localStorage.setItem("pageName", pageName);

      // Dispatch if in Step Two
      if (category && label && !initPage) {
        localStorage.setItem("category", JSON.stringify(category));
        localStorage.setItem("label", JSON.stringify(label));
        setTemplate({ category, label });
      }

      navigate(`/editor/page/${data.Pages.attributes.pageId}`);
      setIsLoading(false);
    } catch (error) {
      console.error("Error creating page:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const navigateToEditor = async (label?: string) => {
    localStorage.setItem("initialized", "true");

    if (label) {
      localStorage.setItem("category", JSON.stringify("Email"));
      localStorage.setItem("label", JSON.stringify(label));
      setTemplate({ category: "Email", label });
    }

    const campaign = await campaignDB.get(cmpId);
    if (campaign) {
      await campaignDB.delete(cmpId);
    }

    navigate(
      `/editor/campaign/${campaignId}?orgsId=${orgsId}&orgsNum=${orgsNum}`
    );
  };

  const handleGoBack = () => {
    if (isCampaign) {
      navigate(
        `/organization/${orgsId}/new-campaign/${campaignId}?modal=true&orgsNum=${orgsNum}`,
        { replace: true }
      );

      return;
    }

    navigate(`/pages/${currentPage || "1"}/design`, { replace: true });
  };

  return (
    <div className="w-full h-full bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100">
      {showPanel && (
        <header className="flex h-16 items-center justify-between px-4 md:px-6 py-3 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
          <div className="flex items-center gap-4">
            <div className="flex items-center border-r border-gray-200 dark:border-gray-700 pr-4">
              <Link to="/" className="inline-flex items-center">
                <img
                  src="/Mailrion/Logo-main.png"
                  alt="mailrion logo"
                  className="w-28 h-auto object-contain"
                />
              </Link>
            </div>
            <button
              onClick={handleGoBack}
              className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-primary transition cursor-pointer"
            >
              <MdKeyboardBackspace className="w-5 h-5" />
              <span className="hidden sm:inline">Back To Templates</span>
            </button>
          </div>

          {/* Device sizes */}
          <div className="flex items-center justify-baseline gap-4">
            <div className="flex items-center gap-2">
              <button
                title="Desktop"
                onClick={() => setDeviceWidth(0)}
                className={`w-12 h-9 flex items-center justify-center rounded-md cursor-pointer transition ${
                  deviceWidth === 0
                    ? "bg-gray-100 dark:bg-gray-700"
                    : "hover:bg-gray-50 dark:hover:bg-gray-800"
                }`}
              >
                <img
                  src="/editor/icons/screen.svg"
                  alt="desktop"
                  className="w-5 h-5 dark:invert"
                />
              </button>
              <button
                title="Tablet"
                onClick={() => setDeviceWidth(768)}
                className={`w-12 h-9 flex items-center justify-center rounded-md cursor-pointer transition ${
                  deviceWidth === 768
                    ? "bg-gray-100 dark:bg-gray-700"
                    : "hover:bg-gray-50 dark:hover:bg-gray-800"
                }`}
              >
                <img
                  src="/editor/icons/tab.svg"
                  alt="tablet"
                  className="w-5 h-5 dark:invert"
                />
              </button>
              <button
                title="Mobile"
                onClick={() => setDeviceWidth(375)}
                className={`w-12 h-9 flex items-center justify-center rounded-md cursor-pointer transition ${
                  deviceWidth === 375
                    ? "bg-gray-100 dark:bg-gray-700"
                    : "hover:bg-gray-50 dark:hover:bg-gray-800"
                }`}
              >
                <img
                  src="/editor/icons/smartphone.svg"
                  alt="mobile"
                  className="w-5 h-5 dark:invert"
                />
              </button>
            </div>
          </div>

          {/* Preview Button */}
          <div className="flex items-center gap-3">
            <Button
              size="small"
              text="Preview"
              loading={isLoading}
              onClick={() => setShowPanel(false)}
              className="px-3 "
            />

            <Button
              size="small"
              variant="outline"
              text={isLoading ? "Editing..." : "Edit this Site"}
              loading={isLoading}
              onClick={() =>
                isCampaign
                  ? navigateToEditor(label)
                  : createPage(category, label)
              }
              className="px-3"
            />
          </div>
        </header>
      )}

      <div
        className="relative w-full"
        style={{ height: showPanel ? "calc(100dvh - 64px)" : "100dvh" }}
      >
        {!showPanel && (
          <button
            title="Show Top Panel"
            className="absolute left-4 top-4 z-50 bg-gray-700 dark:bg-gray-200 text-white dark:text-gray-800 rounded-md p-2 shadow-md hover:bg-primary transition hover:text-white cursor-pointer"
            onClick={() => setShowPanel(true)}
          >
            <BiHide className="w-5 h-5" />
          </button>
        )}

        {/* Loader Overlay */}
        {iframeLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/70 dark:bg-gray-800/70 z-40">
            <div className="w-10 h-10 border-4 border-t-transparent border-gray-600 dark:border-gray-300 rounded-full animate-spin"></div>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
              Loading preview...
            </p>
          </div>
        )}

        <div className="flex justify-center items-start w-full h-full overflow-auto">
          <div
            ref={containerRef}
            className="flex justify-center items-start w-full"
          >
            <iframe
              src={htmlData["home"]}
              title="preview"
              className="block border-none"
              onLoad={() => setIframeLoading(false)}
              style={{
                width:
                  typeof iframeWidth === "number"
                    ? `${iframeWidth}px`
                    : iframeWidth,
                height: showPanel ? "calc(100dvh - 64px)" : "100dvh",
                maxWidth: "100%",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                transition: "width 0.3s ease-in-out",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(Preview);
