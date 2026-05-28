import SkeletonCampaignClicks from "@/components/SkeletonLoaders/SkeletonCampaignClicks";
import { useGetCampaignClicks } from "@/services/campaign/use-campaign";
import HeadingEffect from "@/components/TransitionEffects/Heading";
import { HiOutlineCursorArrowRays } from "react-icons/hi2";
import usePageMetadata from "@/components/UsePageMetadata";
import { useParams, useNavigate } from "react-router-dom";
import NoItemFound from "@/components/NoItemFound";
import { useUtil } from "@/context/UtilProvider";
import { FaArrowLeft } from "react-icons/fa6";
import { useEffect, memo } from "react";
import {
  HiOutlineMail,
  HiOutlineMailOpen,
  HiOutlineCursorClick,
  HiOutlineLightningBolt,
  HiOutlineUserRemove,
  HiOutlineClock
} from "react-icons/hi";

const CampaignClicks = () => {
  const { id, campaignId } = useParams<{ id: string; campaignId: string }>();
  const navigate = useNavigate();
  const { data, isLoading } = useGetCampaignClicks(campaignId || "");
  const { setPageSearch } = useUtil();

  useEffect(() => {
    setPageSearch({ content: "Campaign Clicks", show: true });
  }, []);

  usePageMetadata({
    title: "Campaign Clicks | Mailrion",
    description: "View clicks for a specific campaign",
  });

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto p-4 mt-8">
        <SkeletonCampaignClicks count={6} />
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
              Campaign Clicks Details
            </h1>
          </HeadingEffect>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col gap-6 p-4 mt-2">
        {(!data?.message || !Array.isArray(data?.message) || data?.message?.length === 0) ? (
          <div className="max-w-7xl mx-auto"> <NoItemFound content="No clicks data available for this campaign." /></div>
        ) : (
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {data?.message?.map((clickInfo, idx) => (
              <div
                key={idx}
                className="group w-full border border-gray-200 dark:border-gray-700 rounded-xl p-5 bg-white dark:bg-gray-800 shadow-sm hover:shadow-md hover:border-primary/40 transition-all duration-300 flex flex-col"
              >
                {/* Recipient Header */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-1.5">
                    <HiOutlineMail className="text-xs" />
                    <span>Recipient</span>
                  </div>
                  <h3 className="text-base font-semibold text-gray-800 dark:text-gray-200 truncate w-full" title={clickInfo.recipient}>
                    {clickInfo.recipient}
                  </h3>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-blue-50/50 dark:bg-blue-900/10 p-4 rounded-xl border border-blue-100/50 dark:border-blue-900/30">
                    <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-2">
                      <HiOutlineMailOpen className="text-lg" />
                      <p className="text-[11px] font-bold uppercase">Opens</p>
                    </div>
                    <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{clickInfo.total_open}</p>
                  </div>

                  <div className="bg-green-50/50 dark:bg-green-900/10 p-4 rounded-xl border border-green-100/50 dark:border-green-900/30">
                    <div className="flex items-center gap-2 text-green-600 dark:text-green-400 mb-2">
                      <HiOutlineCursorClick className="text-lg" />
                      <p className="text-[11px] font-bold uppercase">Clicks</p>
                    </div>
                    <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{clickInfo.total_clicks}</p>
                  </div>

                  <div className="bg-purple-50/50 dark:bg-purple-900/10 p-4 rounded-xl border border-purple-100/50 dark:border-purple-900/30">
                    <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 mb-2">
                      <HiOutlineLightningBolt className="text-lg" />
                      <p className="text-[11px] font-bold uppercase">CTA</p>
                    </div>
                    <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{clickInfo.total_cta_clicks}</p>
                  </div>

                  <div className="bg-red-50/50 dark:bg-red-900/10 p-4 rounded-xl border border-red-100/50 dark:border-red-900/30">
                    <div className="flex items-center gap-2 text-red-600 dark:text-red-400 mb-2">
                      <HiOutlineUserRemove className="text-lg" />
                      <p className="text-[11px] font-bold uppercase">Unsub</p>
                    </div>
                    <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{clickInfo.total_unsubscribed_clicks}</p>
                  </div>
                </div>

                {/* History Section */}
                {clickInfo.clicks && clickInfo.clicks.length > 0 && (
                  <div className="mt-auto border-t pt-5 border-gray-200 dark:border-gray-700/50">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Click Activity</h4>
                      <HiOutlineClock className="text-gray-400" />
                    </div>
                    <ul className="space-y-2.5 h-48 overflow-y-auto pr-2 custom-scrollbar">
                      {clickInfo.clicks.map((click, cIdx) => (
                        <li key={click.id || cIdx} className="bg-gray-50/50 dark:bg-gray-700/30 border border-gray-100 dark:border-gray-600/30 p-3 rounded-lg flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-full ${click.attributes.type.includes('open') ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'} dark:bg-opacity-20`}>
                              {click.attributes.type.includes('open') ? <HiOutlineMailOpen size={14} /> : <HiOutlineCursorArrowRays size={14} />}
                            </div>
                            <div>
                              <p className="text-xs font-bold capitalize text-gray-700 dark:text-gray-200 leading-none mb-1">{click.attributes.type}</p>
                              <p className="text-[10px] text-gray-400 font-medium">Recorded Count: {click.attributes.count}</p>
                            </div>
                          </div>

                          {(click.attributes.has_delivered || click.attributes.has_opened || click.attributes.has_clicked) && (
                            <div className="flex gap-1.5">
                              {click.attributes.has_delivered && <div className="w-1.5 h-1.5 rounded-full bg-green-500" title="Delivered" />}
                              {click.attributes.has_opened && <div className="w-1.5 h-1.5 rounded-full bg-blue-500" title="Opened" />}
                              {click.attributes.has_clicked && <div className="w-1.5 h-1.5 rounded-full bg-purple-500" title="Clicked" />}
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default memo(CampaignClicks);
