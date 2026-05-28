import { HiOutlineChartBar, HiOutlineCalendar, HiOutlineRefresh } from "react-icons/hi";
import SkeletonCampaignStats from "@/components/SkeletonLoaders/SkeletonCampaignStats";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { useGetAllCampaignStats } from "@/services/campaign/use-campaign";
import { useOrganizationContext } from "@/context/OrganizationContext";
import HeadingEffect from "@/components/TransitionEffects/Heading";
import CustomPagination from "@/components/CustomPagination";
import usePageMetadata from "@/components/UsePageMetadata";
import NoItemFound from "@/components/NoItemFound";
import { useUtil } from "@/context/UtilProvider";
import { FaArrowLeft } from "react-icons/fa6";
import Button from "@/components/Button";
import { useEffect, memo } from "react";

const CampaignStats = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPageParams = searchParams.get("page");
  const currentPage = currentPageParams ? parseInt(currentPageParams, 10) : 1;

  const {
    selectedOrganization: { id: orgID },
  } = useOrganizationContext();

  const { data, isLoading } = useGetAllCampaignStats(orgID, currentPage);

  const handlePageChange = (page: number) => {
    setSearchParams({ page: page.toString() });
  };
  const { setPageSearch } = useUtil();

  useEffect(() => {
    setPageSearch({ content: "Campaign Stats", show: true });
  }, []);

  usePageMetadata({
    title: "Campaign Stats | Mailrion",
    description: "View stats for your campaigns",
  });

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto p-4 mt-8">
        <SkeletonCampaignStats count={6} />
      </div>
    );
  }

  return (
    <div className="overflow-y-auto" style={{ height: "calc(100dvh - 84px)" }}>
      {/* Title */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-4">
          <div onClick={() => navigate(-1)} className="text-gray-700 dark:text-gray-300 hover:text-primary transition-colors cursor-pointer">
            <FaArrowLeft />
          </div>
          <HeadingEffect>
            <h1 className="font-poppins text-2xl font-semibold text-gray-800 dark:text-gray-200">
              Campaign Stats
            </h1>
          </HeadingEffect>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col gap-4 p-4">
        {data?.data?.length === 0 ? (
          <div className="max-w-7xl mx-auto"> <NoItemFound content="No stats data available for this campaign." /></div>
        ) : (
          <div>
            <ul className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 list-none pb-16">
            {data?.data?.map((stat) => (
              <li
                key={stat.id}
                className="group w-full border border-gray-200 dark:border-gray-700 rounded-xl p-5 bg-white dark:bg-gray-800 shadow-sm hover:shadow-md hover:border-primary/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-2.5 bg-primary/10 dark:bg-primary/20 rounded-lg text-primary">
                      <HiOutlineChartBar size={22} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50 px-2 py-1 rounded">
                      Campaign
                    </span>
                  </div>

                  <h4 className="text-lg font-poppins font-semibold text-gray-800 dark:text-gray-100 mb-4 line-clamp-2 min-h-14">
                    {stat.attributes.campaign_name}
                  </h4>

                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2.5 text-xs text-gray-500 dark:text-gray-400 font-medium">
                      <HiOutlineCalendar className="text-sm opacity-70" />
                      <span>Created: {new Date(stat.attributes.created_on).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-gray-500 dark:text-gray-400 font-medium">
                      <HiOutlineRefresh className="text-sm opacity-70" />
                      <span>Updated: {new Date(stat.attributes.updated_on).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-50 dark:border-gray-700/50 flex justify-end">
                  <Button
                    size="small"
                    text="View Analytics"
                    arrIcon
                    onClick={() =>
                      navigate(
                        `/organization/${id}/campaign-stats/${stat.attributes.campaign_id}`
                      )
                    }
                  />
                </div>
              </li>
            ))}
            </ul>
            {data?.meta && data.meta.total > data.meta.per_page && (
              <div className="absolute bottom-0 left-0 right-0 h-16 md:ml-72 pb-3 z-20 bg-white dark:bg-gray-800">
                <CustomPagination
                  currentPage={currentPage}
                  totalCount={data.meta.total}
                  pageSize={data.meta.per_page}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default memo(CampaignStats);
