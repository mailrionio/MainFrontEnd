import { IViewCampaignData } from "@/services/campaign/campaign-interfaces";
import { useDeleteCampaign } from "@/services/campaign/use-campaign";
import GeneralModal from "@/components/GeneralModal";
import {
  IndexedDBCrud,
  ICampaignDB,
  dbCampaignOpts,
} from "@/helpers/indexedbd.helper";
import { FC, useState } from "react";
import "./deleteCampaign.scss";
import { toast } from "sonner";
import Button from "@/components/Button";

interface props {
  handleClose: () => void;
  campaign: IViewCampaignData | undefined;
  setYesDelete: React.Dispatch<React.SetStateAction<boolean>>;
}

const DeleteCampaign: FC<props> = ({ handleClose, campaign, setYesDelete }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const deleteMutation = useDeleteCampaign();

  const handleOnYesClick = async () => {
    try {
      if (!campaign) return;
      setIsDeleting(true);
      const { id: campaignId } = campaign;
      const cmpId = `mlrCampaign-${campaignId}`;

      await deleteMutation.mutateAsync(campaignId);

      const campaignDB = new IndexedDBCrud<ICampaignDB>(dbCampaignOpts);
      const getCampaign = await campaignDB.get(cmpId);

      if (getCampaign) {
        await campaignDB.delete(cmpId);
      }

      Object.keys(sessionStorage).forEach((key) => {
        if (key.startsWith("lists-") || key.startsWith("campaigns-")) {
          sessionStorage.removeItem(key);
        }
      });

      handleClose();
      setYesDelete(true);
    } catch (error) {
      console.error("Error occurred when deleting ", error);
      toast.error("Failed to delete campaign");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <GeneralModal
      title="Delete Page"
      subTitle=""
      width="400px"
      height="auto"
      handleClose={handleClose}
    >
      <p className="py-3 text-sm text-center">{`Are you sure you want to delete, ${campaign?.attributes.title}?`}</p>

      <div className="flex justify-center items-center mb-3">
        <Button
          className="px-4"
          variant="outline"
          text="No"
          onClick={handleClose}
        />

        <Button
          className="px-4"
          text={isDeleting ? "Deleting..." : "Yes"}
          onClick={handleOnYesClick}
          loading={isDeleting}
        />
      </div>
    </GeneralModal>
  );
};

export default DeleteCampaign;
