import { useNavigate, useParams, useLocation, useSearchParams } from "react-router-dom";
import ImageWithFallback from "@/components/ImageWithFallback/ImageWithFallback";
import SkeletonCampaign from "@/components/SkeletonLoaders/SkeletonCampaign";
import { useOrganizationContext } from "@/context/OrganizationContext";
import HeadingEffect from "@/components/TransitionEffects/Heading";
import CustomPagination from "@/components/CustomPagination";
import usePageMetadata from "@/components/UsePageMetadata";
import FilterOptions from "@/components/FilterOptions";
import { formatDate, truncateText } from "@/helpers";
import {
  useSaveCampaign,
  useViewCampaigns,
  useDuplicateCampaign,
} from "@/services/campaign/use-campaign";
import NoItemFound from "@/components/NoItemFound";
import {
  IViewCampaignData,
} from "@/services/campaign/campaign-interfaces";
import { useUser } from "@/context/AppProvider";
import { LandscapePlaceholder } from "@/assets";
import { useUtil } from "@/context/UtilProvider";
import { stripQuotes } from "@/helpers/strip";
import DeleteCampaign from "./DeleteCampaign";
import Button from "@/components/Button";
import alarm from "@/assets/alarm.svg";
import {
  Fragment,
  memo,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

const ITEMS_PER_PAGE = 16;

const Campaigns = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const {
    selectedOrganization: { id: orgID },
  } = useOrganizationContext();
  const searchParams = useSearchParams()[0];
  const page = searchParams.get("page") || "1";
  const { user } = useUser();
  const [campaign, setIsCampaign] = useState<IViewCampaignData>();
  const [showModal, setShowModal] = useState(false);
  const [yesDelete, setYesDelete] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState(1);
  const { mutateAsync: saveCampaignAsync, isPending: isLoadingSave } =
    useSaveCampaign();
  const { refetch: refetchCampaign } = useViewCampaigns(orgID, +page);
  const { mutateAsync: duplicateCampaignAsync } = useDuplicateCampaign();
  // Parse query parameters (moved before selectedOption usage)
  const queryParams = useMemo(() => {
    return location.search
      .substring(1)
      .split("&")
      .reduce((acc, param) => {
        const [key, value] = param.split("=");
        acc[key] = value;
        return acc;
      }, {} as Record<string, string>);
  }, [location.search]);
  const { setPageSearch } = useUtil();

  const [selectedOption, setSelectedOption] = useState<string>(
    (queryParams as any).filter || "all"
  );
  const normalizedFilter = selectedOption.toLowerCase();
  const filterParam =
    normalizedFilter === "published"
      ? "published"
      : normalizedFilter === "saved"
        ? "saved"
        : undefined;
  const { data: campaignsData, isLoading: loadCampaigns } = useViewCampaigns(
    orgID,
    currentPage,
    filterParam as any
  );

  // Derived state
  const totalPgs = useMemo(
    () =>
      Math.ceil(
        (campaignsData?.meta?.total || 0) /
        (campaignsData?.meta?.per_page || ITEMS_PER_PAGE)
      ),
    [campaignsData?.meta?.total, campaignsData?.meta?.per_page]
  );

  const hasOnePage = useMemo(() => totalPgs <= 1, [totalPgs]);

  // Event handlers
  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const handleOptionChange = useCallback((option: string) => {
    const newOption = option.toLowerCase();
    setSelectedOption(newOption);
  }, []);

  const saveCampaign = useCallback(async () => {
    const userId = user.id;
    const emailBuilder = {
      userId: "",
      campaignId: "",
      content: {
        html: "",
        css: "",
        headContent: "",
      },
      canvasData: { styles: [], scripts: [] },
      assets: [],
      styles: [],
      pages: [
        {
          frames: [
            {
              component: {},
              id: "",
            },
          ],
          type: "",
          id: "",
        },
      ],
      symbols: [],
      dataSources: [],
    };
    const response = await fetch("/placeholder.png");
    const screenshot = await response.blob();
    const iamgeFile = new File([screenshot], "screenshot.png", {
      type: "image/png",
    });

    const resp = await saveCampaignAsync({
      name: "New Campaign",
      subject: "Campaign Subject",
      content: undefined,
      lists: [],
      exclude_lists: [],
      sender_email: userId,
      sender_name: userId,
      organization_id: orgID,
      email_builder: emailBuilder,
      screenshot: iamgeFile,
      isBuilder: 1,
    });

    localStorage.setItem("editCampaign", "false");

    navigate(
      `/organization/${id}/new-campaign/${resp.message.id}?page=${currentPage}`
    );

    // Get All Updated Campaign Data
    refetchCampaign();
  }, [user.id, orgID, id, currentPage, navigate]);

  const handleOnEdit = useCallback(
    (data: IViewCampaignData) => {
      localStorage.setItem("editCampaign", "true");
      navigate(
        `/organization/${id}/new-campaign/${data.id}?page=${currentPage}`
      );
    },
    [id, currentPage, navigate]
  );

  const handleOnDelete = useCallback((data: IViewCampaignData) => {
    setIsCampaign(data);
    setShowModal(true);
  }, []);

  // Effects
  useEffect(() => {
    setPageSearch({ content: "Campaigns", show: true });
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    params.set("page", currentPage.toString());
    params.set("filter", selectedOption.toLowerCase());
    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  }, [currentPage, selectedOption, navigate, location.pathname]);

  useEffect(() => {
    if (yesDelete) {
      if (
        (campaignsData?.meta?.total || 0) %
        (campaignsData?.meta?.per_page || ITEMS_PER_PAGE) ===
        1 &&
        currentPage > 1
      ) {
        setCurrentPage((prev) => prev - 1);
      }
      setYesDelete(false);
    }
  }, [
    yesDelete,
    campaignsData?.meta?.total,
    campaignsData?.meta?.per_page,
    selectedOption,
    currentPage,
  ]);

  usePageMetadata({
    title: "Campaigns | Mailrion",
    description: "Create and manage your campaigns here",
  });

  // Render helpers
  const renderCampaignGrid = useCallback(() => {
    if (loadCampaigns) {
      return <SkeletonCampaign />;
    }

    if (!campaignsData?.data || campaignsData.data.length === 0) {
      return <div className="max-w-7xl mx-auto"> <NoItemFound content="No campaign created yet!" /></div>;
    }

    return (
      <ul className="grid gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-4 w-full list-none">
        {campaignsData.data.map((data, idx) => {
          let title = stripQuotes(data.attributes.title);
          const newtxt = "New Campaign";
          const txtId = data.id.slice(0, 5);
          title = title === newtxt ? `${newtxt} ${txtId}` : title;

          return (
            <Fragment key={idx}>
              {idx === 0 && (
                <li className="w-full border border-gray-300 dark:border-gray-600 rounded-md hover:border-primary dark:bg-gray-700 transition">
                  <div className="relative aspect-video w-full overflow-hidden border-b border-gray-300">
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <img src={alarm} alt="Alarm Icon" className="w-10 h-10" />
                    </div>
                  </div>
                  <div className="flex justify-center items-center mt-2">
                    <Button
                      plusIcon
                      size="small"
                      loading={isLoadingSave}
                      className="whitespace-nowrap"
                      text={isLoadingSave ? "Creating..." : "New campaign"}
                      onClick={saveCampaign}
                    />
                  </div>
                </li>
              )}

              <li className="w-full border border-gray-300 dark:border-gray-600 rounded-md hover:border-primary dark:bg-gray-700 transition overflow-hidden">
                <div className="relative aspect-video w-full overflow-hidden bg-gray-100 border-b border-gray-300 group">
                  <ImageWithFallback
                    src={
                      data?.attributes?.screenshot?.src || LandscapePlaceholder
                    }
                    alt="Thumbnail"
                    fallbackSrc={LandscapePlaceholder}
                    className="h-full w-full object-contain"
                  />
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-all duration-200" />
                  <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 translate-y-[250px] group-hover:translate-y-[-50%] transition-all duration-200 flex flex-col gap-1 lg:gap-2 w-1/2 z-10 ${data.attributes.status?.toLowerCase() === "published" ? "grid grid-cols-2 gap-2 w-[90%]" : ""}`}>
                    <button
                      className="border border-primary text-primary rounded-full text-xs lg:text-sm font-medium py-1 hover:bg-primary hover:text-white transition cursor-pointer"
                      onClick={() => handleOnEdit(data)}
                    >
                      Edit
                    </button>
                    <button
                      className={`bg-primary text-white rounded-full text-xs lg:text-sm font-medium py-1 hover:bg-primary-dark transition cursor-pointer ${data.attributes.status?.toLowerCase() === "published" ? "bg-transparent border border-primary text-primary! hover:bg-primary hover:text-white!" : ""}`}
                      onClick={() => handleOnDelete(data)}
                    >
                      Delete
                    </button>
                    {data.attributes.status?.toLowerCase() === "published" ? (
                      <>
                        <button
                          className="bg-primary text-white rounded-full text-xs lg:text-sm font-medium py-1 hover:bg-primary-dark transition cursor-pointer"
                          onClick={() => navigate(`/organization/${id}/campaign-stats/${data.id}`)}
                        >
                          Stats
                        </button>
                        <button
                          className="bg-primary text-white rounded-full text-xs lg:text-sm font-medium py-1 hover:bg-primary-dark transition cursor-pointer"
                          onClick={() => duplicateCampaignAsync(data.id)}
                        >
                          Duplicate
                        </button>
                      </>
                    ) : null}
                  </div>
                </div>
                <h4 className="m-2 text-base font-semibold text-gray-800 dark:text-gray-200">
                  {truncateText(title || `Untitled${idx}`, 28)}
                </h4>
                <p className="m-2 text-xs text-gray-500 dark:text-gray-300 opacity-70">
                  Opened {formatDate(data.attributes.updated_on)}
                </p>
              </li>
            </Fragment>
          );
        })}
      </ul>
    );
  }, [
    campaignsData,
    loadCampaigns,
    isLoadingSave,
    saveCampaign,
    handleOnEdit,
    handleOnDelete,
    duplicateCampaignAsync,
    id,
    navigate,
  ]);

  return (
    <>
      <div
        style={{ height: `calc(100dvh - ${hasOnePage ? 84 : 138}px)` }}
        className="overflow-y-auto"
      >
        {showModal && (
          <DeleteCampaign
            campaign={campaign}
            handleClose={() => setShowModal(false)}
            setYesDelete={setYesDelete}
          />
        )}

        {/* Title */}
        <div className="border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 py-2">
            <HeadingEffect>
              <h1 className="font-poppins text-3xl font-semibold text-gray-800 dark:text-gray-200">
                Campaigns
              </h1>
            </HeadingEffect>
          </div>
        </div>

        {/* Filters */}
        <div className="border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 py-3 gap-4 flex flex-wrap sm:flex-nowrap justify-between items-center">
            <FilterOptions
              options={["All", "Published", "Saved"]}
              activeOption={selectedOption}
              onOptionChange={handleOptionChange}
            />

            <div className="flex gap-2 flex-wrap sm:flex-nowrap">
              <Button
                plusIcon
                size="small"
                disabled={isLoadingSave}
                className="bg-primary text-white hover:bg-primary-dark transition rounded-md px-4 py-2 whitespace-nowrap"
                text={isLoadingSave ? "Creating..." : "New campaign"}
                onClick={saveCampaign}
              />
            </div>
          </div>
        </div>

        {/* Campaigns Grid */}
        <div className="max-w-7xl mx-auto flex flex-wrap gap-4 p-4">
          {renderCampaignGrid()}
        </div>
      </div>

      <CustomPagination
        currentPage={currentPage}
        totalCount={campaignsData?.meta?.total || 0}
        pageSize={campaignsData?.meta?.per_page || ITEMS_PER_PAGE}
        onPageChange={handlePageChange}
      />
    </>
  );
};

export default memo(Campaigns);
