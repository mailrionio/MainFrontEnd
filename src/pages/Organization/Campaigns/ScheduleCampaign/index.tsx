import { usePublishCampaign } from "@/services/campaign/use-campaign";
import { stripQuotes, extractRionContent } from "@/helpers/strip";
import { inlineHTMLContent } from "@/helpers/inline.styling";
import { ChangeEvent, useCallback, useState } from "react";
import GeneralModal from "@/components/GeneralModal";
import { flattenArray } from "@/helpers/flat.array";
import { CampaignFormData, parseHtmlForUnsubscribe } from "../NewCampaign";
import {
  CampaignPayload,
  ShowCampaignIndexResponse,
  ViewCampaignResponse,
} from "@/services/campaign/campaign-interfaces";
import CalendarPicker from "./CalenderPicker";
import Button from "@/components/Button";
import TimePicker from "./TimePicker";
import "./schedule-campaign.scss";
import {
  QueryObserverResult,
  RefetchOptions,
} from "@tanstack/react-query";
import { toast } from "sonner";

type IFrequency = "daily" | "weekly" | "monthly";

interface props {
  user: any;
  list: string[];
  orgID: string;
  showBuilder: boolean;
  campaignId?: string;
  textEditorValue: string;
  formData: CampaignFormData;
  campaignData?: ShowCampaignIndexResponse;
  handleClose: () => void;
  htmlContent: () => string;
  goBack: () => Promise<void>;
  setCampaignStatus: (value: React.SetStateAction<string>) => void;
  refetchCampaign: (
    options?: RefetchOptions | undefined,
  ) => Promise<QueryObserverResult<ViewCampaignResponse, any>>;
  refetch: (
    options?: RefetchOptions | undefined,
  ) => Promise<QueryObserverResult<ShowCampaignIndexResponse, any>>;
}

const getCurrentTimeData = () => {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  const when = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  const timeUI = `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')}`;

  let finalHour = h12;
  if (when === "PM" && h12 !== 12) {
    finalHour = h12 + 12;
  }

  const sendTime = `${String(finalHour).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  return { day: now.getDate().toString(), timeUI, when, sendTime };
};

const ScheduleCampaign = ({
  user,
  list,
  orgID,
  campaignId,
  formData,
  showBuilder,
  handleClose,
  goBack,
  refetch,
  refetchCampaign,
  setCampaignStatus,
  campaignData,
  textEditorValue,
  htmlContent,
}: props) => {
  const timeData = getCurrentTimeData();
  const [frequency, setFrequency] = useState<IFrequency>();
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [sendTime, setSendTime] = useState(timeData.sendTime);
  const [dayOfMonth, setDayOfMonth] = useState(timeData.day);
  const [selectedTimeObj, setSelectedTimeObj] = useState<{
    time: string;
    when: string;
  }>({ time: timeData.timeUI, when: timeData.when });
  const { mutateAsync: publishCampaignMutate, isPending: isLoading } =
    usePublishCampaign();

  const handleSelectDate = (day: string) => {
    setDayOfMonth(day);
  };

  const handleSelectedTime = (time: string, when: string) => {
    setSelectedTimeObj({ time, when });

    const [hours, minutes] = time.split(':');
    let hUI = parseInt(hours, 10);

    // Normalize to 12-hour basis regardless of input format
    let h12 = hUI % 12 || 12;

    let finalHour = h12;
    if (when === "PM") {
      // 24h format for PM: 1 PM becomes 13, 12 PM remains 12
      if (h12 !== 12) {
        finalHour = h12 + 12;
      }
    }

    const timeFormatted = `${String(finalHour).padStart(2, '0')}:${minutes}`;
    setSendTime(timeFormatted);
  };

  const handleDayToggle = (day: string) => {
    setSelectedDays((prevDays) => {
      if (prevDays.includes(day)) {
        return prevDays.filter((d) => d !== day);
      } else {
        return [...prevDays, day];
      }
    });
  };

  const publishCampaign = useCallback(async () => {

    try {
      const emailBuilder =
        campaignData?.message.attributes.email_builder.attributes;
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

      if (!orgID || !campaignId) return;
      localStorage.setItem("campaignSubject", formData.subject.trim());

      let payload: CampaignPayload = {
        name: formData.campaignName.trim(),
        subject: formData.subject.trim(),
        content: parseHtmlForUnsubscribe(text),
        lists: flattenArray(list),
        exclude_lists: [],
        sender_email: user.id,
        sender_name: user.id,
        organization_id: orgID,
        email_builder: eBuilder as any,
        isBuilder: showBuilder ? 1 : 0,
        campaign_id: campaignId!,
        screenshot: new File([new Blob()], "s.png"),
        schedule: 1,
      };

      if (frequency) {
        payload = {
          ...payload,
          frequency
        };
      }

      if (selectedDays.length > 0) {
        payload = {
          ...payload,
          selected_days: selectedDays.map(day => day.toLowerCase()).join(',')
        };
      }

      if (sendTime) {
        payload = {
          ...payload,
          send_time: sendTime
        };
      }

      if (dayOfMonth) {
        payload = {
          ...payload,
          day_of_month: dayOfMonth
        };
      }

      await publishCampaignMutate(payload);

      setCampaignStatus("published");

      // Refetch fresh data for Campaign
      refetchCampaign();
      refetch();
      goBack();
      handleClose();
    } catch (error: any) {
      toast.error("Failed to published campaign");
    }
  }, [
    textEditorValue,
    showBuilder,
    list,
    frequency,
    selectedDays,
    sendTime,
    dayOfMonth,
    user,
    orgID,
    campaignId,
    formData,
    campaignData,
  ]);

  const handleScheduleCampaign = (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    publishCampaign();
  };

  return (
    <GeneralModal
      title="Schedule Campaign"
      subTitle="Configure your auto-responder schedule"
      width="850px"
      height="640px"
      handleClose={handleClose}
    >
      <form className="flex flex-col h-full" onSubmit={handleScheduleCampaign}>
        <div className="flex-1 overflow-y-auto space-y-4">
          {/* Frequency Section */}
          <section>
            <h3 className="text-gray-900 dark:text-gray-100 text-sm font-medium mb-3">Frequency</h3>
            <div className="flex gap-2">
              {["Daily", "Weekly", "Monthly"].map((item) => (
                <button
                  key={item.toLocaleLowerCase()}
                  type="button"
                  onClick={() => setFrequency(item.toLocaleLowerCase() as IFrequency)}
                  className={`px-6 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200 ${frequency === item.toLocaleLowerCase()
                    ? "bg-primary text-white border-primary"
                    : "bg-gray-50 dark:bg-slate-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700"
                    }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </section>

          {/* Configuration */}
          <div className="flex flex-col gap-6">
            {/* Left Column: Calendar */}
            <section className="space-y-3">
              <h3 className="text-gray-900 dark:text-gray-100 text-sm font-medium">Select Date</h3>
              <CalendarPicker onSelectDate={handleSelectDate} />
            </section>

            {/* Right Column: Days & Time */}
            <div className="flex flex-col gap-8">
              {/* Day selection */}
              <section>
                <h3 className="text-gray-900 dark:text-gray-100 text-sm font-medium mb-3">Select Days</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
                  ].map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => handleDayToggle(day)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all duration-200 ${selectedDays.includes(day)
                        ? "bg-primary text-white border-primary"
                        : "bg-gray-50 dark:bg-slate-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700"
                        }`}
                    >
                      <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selectedDays.includes(day) ? "bg-white border-white" : "border-gray-300 dark:border-slate-600"
                        }`}>
                        {selectedDays.includes(day) && (
                          <div className="w-2 h-2 bg-primary rounded-sm" />
                        )}
                      </div>
                      {day}
                    </button>
                  ))}
                </div>
              </section>

              {/* Time Picker */}
              <section>
                <TimePicker
                  onTimeSelect={handleSelectedTime}
                  defaultTime={selectedTimeObj.time}
                  defaultWhen={selectedTimeObj.when}
                />
              </section>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="border-t border-gray-100 dark:border-slate-800 p-4 mt-4 flex justify-center gap-3">
          <Button
            text="Cancel"
            size="small"
            variant="outline"
            disabled={isLoading}
            onClick={handleClose}
          />
          <Button
            text={isLoading ? "Publishing..." : "Save and Publish"}
            type="submit"
            size="small"
            disabled={isLoading || !frequency}
          />
        </div>
      </form>
    </GeneralModal>
  );
};

export default ScheduleCampaign;
