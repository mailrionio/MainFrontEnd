import { useViewCampaigns } from "@/services/campaign/use-campaign";
import DeleteConfirmation from "@/components/DeleteConfirmation";
import ButtonSpinner from "@/components/ButtonSpiner";
import GeneralModal from "@/components/GeneralModal";
import toggleArrow from "@/assets/toggleArr.svg";
import { useUser } from "@/context/AppProvider";
import Button from "@/components/Button";
import sentIcon from "@/assets/sent.svg";
import { useState } from "react";
import "./view-campaign.scss";

interface props {
  campaignID: string | number;
  handleClose: () => void;
  handleDeleteCampaign: () => void;
  deleteLoading: boolean;
}

const ViewCampaign = ({
  handleClose,
  campaignID,
  handleDeleteCampaign,
  deleteLoading,
}: props) => {
  const [toggleSubject, setToggleSubject] = useState<boolean>(false);
  const [toggleBody, setToggleBody] = useState<boolean>(true);
  const { user } = useUser();
  const [confirmDel, setConfirmDel] = useState(false);
  const { data: campaignData, isLoading } = useViewCampaigns(
    `${campaignID}`,
    1
  );

  return (
    <div>
      <GeneralModal
        title="Campaign details"
        width="720px"
        height="620px"
        handleClose={handleClose}
      >
        {confirmDel && (
          <DeleteConfirmation
            title="Delete the campaign"
            content="Are you sure you want to delete this campaign? This action is irreversible."
            width="400px"
            height="250px"
            isLoading={deleteLoading}
            handleClose={() => setConfirmDel(false)}
            actionBtnClick={handleDeleteCampaign}
          />
        )}

        {isLoading ? (
          <ButtonSpinner />
        ) : (
          <div className="mt-4">
            {/* Header */}
            <div className="flex justify-between mb-8">
              <div className="flex items-center">
                {/* Image Section (optional) */}
                {/* <div className="w-[145px] h-[108px] rounded-lg mr-2">
                  <img
                    src={dummy}
                    alt=""
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div> */}

                {/* Title and Meta */}
                <div>
                  <h2 className="text-base font-semibold">
                    {campaignData?.data[0].attributes.title}
                  </h2>
                  {/* <div className="flex items-center text-gray-500 text-sm">
                    <FaFacebook className="mr-1" />
                    <span>Facebook</span>
                  </div> */}
                  {/* <p className="text-gray-500 text-xs"> 
                    {dateWithTime(campaign.created_on as string)} 
                  </p> */}
                </div>
              </div>
            </div>

            {/* Filter Options */}
            <div className="mb-4">
              <div className="flex flex-wrap items-center gap-3">
                {/* <div className="cursor-pointer flex items-center gap-2 text-sm text-gray-700 hover:text-orange-500">
                  <img src={editIcon} alt="" className="w-4 h-4" />
                  Edit
                </div> */}
                <div
                  className="cursor-pointer text-sm font-medium text-red-600 hover:text-red-700"
                  onClick={() => setConfirmDel(true)}
                >
                  Delete
                </div>
                <div className="text-sm text-gray-600">{user.email}</div>
                <div className="flex items-center gap-1 px-3 py-1 rounded-2xl bg-green-50 text-green-700 text-sm font-medium">
                  <img src={sentIcon} alt="" className="w-4 h-4" />
                  Sent
                </div>
              </div>
            </div>

            {/* Recipients (optional) */}
            {/* <div className="mt-4">
              <p className="text-xs font-medium text-gray-500">Send to:</p>
              <div className="flex items-center mt-2 gap-2">
                {["test1", "test2", "test3"].map((r) => (
                  <div
                    key={r}
                    className="px-2 py-1 rounded-md text-orange-500 bg-orange-100 text-xs font-medium"
                  >
                    {r}
                  </div>
                ))}
              </div>
            </div> */}

            {/* Campaign Body */}
            <div className="space-y-3">
              {/* Subject */}
              <div className={`transition-all ${toggleSubject ? "rotate-90" : ""}`}>
                <div className="flex justify-between items-center mt-2">
                  <p className="text-orange-500 text-sm font-medium uppercase tracking-wide">
                    Subject
                  </p>
                  <div className="h-px bg-orange-500 flex-1 mx-4"></div>
                  <img
                    src={toggleArrow}
                    alt=""
                    className={`cursor-pointer transition-transform duration-300 ${
                      toggleSubject ? "rotate-90" : ""
                    }`}
                    onClick={() => setToggleSubject(!toggleSubject)}
                  />
                </div>
                {toggleSubject && (
                  <p className="text-sm text-gray-700 mt-2">
                    {campaignData?.data[0].attributes.subject}
                  </p>
                )}
              </div>

              {/* Body */}
              <div className={`transition-all ${toggleBody ? "rotate-90" : ""}`}>
                <div className="flex justify-between items-center mt-2">
                  <p className="text-orange-500 text-sm font-medium uppercase tracking-wide">
                    Body
                  </p>
                  <div className="h-px bg-orange-500 flex-1 mx-4"></div>
                  <img
                    src={toggleArrow}
                    alt=""
                    className={`cursor-pointer transition-transform duration-300 ${
                      toggleBody ? "rotate-90" : ""
                    }`}
                    onClick={() => setToggleBody(!toggleBody)}
                  />
                </div>
                {toggleBody && (
                  <div
                    className="mt-2 text-sm text-gray-700"
                    dangerouslySetInnerHTML={{
                      __html: campaignData?.data[0].attributes
                        .subject as string,
                    }}
                  />
                )}
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex justify-end items-center mt-6 gap-2">
              <Button
                text="Close"
                className="border border-gray-300 text-gray-700 hover:bg-gray-100"
                onClick={handleClose}
              />
              {/* <Button text="Delete" onClick={handleDeleteCampaign} /> */}
            </div>
          </div>
        )}
      </GeneralModal>
    </div>
  );
};

export default ViewCampaign;
