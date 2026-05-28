import { IPages } from "@/services/landingPage/landingPage-interfaces";
import { ChangeEvent, FC, FormEvent, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import GeneralModal from "@/components/GeneralModal";
import InputField from "@/components/InputField";
import { useUtil } from "@/context/UtilProvider";
import Button from "@/components/Button";
import { toast } from "sonner";

interface Props {
  handleClose: () => void;
  isEdit: boolean;
  page: IPages | undefined;
}

const CreateLandingPage: FC<Props> = ({ handleClose, isEdit, page }) => {
  const [pageName, setPageNameState] = useState<string>(
    isEdit ? page?.pageName || "" : ""
  );
  const { setIsCampaign, setPageName } = useUtil();
  const [projExist, setProjExist] = useState(false);
  const navigate = useNavigate();
  const { pageId } = useParams();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!pageName) {
      toast.info("Please enter page name.");
      return;
    }

    if (isEdit && page) {
      setProjExist(true);
      localStorage.setItem("initialized", "false");
      setIsCampaign(false);

      handleClose();
      navigate(`/editor/page/${page.pageId || ""}`);
      return;
    }

    handleClose();
    navigate(`design`);
    setPageName(pageName);
  };

  const handleOnChange = (evt: ChangeEvent<HTMLInputElement>) => {
    const value = evt.target.value;
    setPageNameState(value);
  };

  return (
    <GeneralModal
      title={`${isEdit ? "Edit" : "Create"} Page`}
      subTitle="Provide details about your page to start"
      width="600px"
      height="auto"
      handleClose={handleClose}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Input Section */}
        <div>
          <InputField
            handleChange={handleOnChange}
            name="pageName"
            classes=""
            value={pageName}
            placeholder="Page Name"
            label="Page Name"
            required
            disabled={isEdit}
            inputClassName="dark:disabled:!bg-gray-700"            
          />
        </div>

        {/* Button Section */}
        <div className="flex justify-between items-center mt-4 pt-2">
          <div />
          <div className="flex items-center space-x-4">
            {/* Cancel Button */}
            <Button size="small" variant="outline" text={"Cancel"} onClick={handleClose} />

            {/* Create/Edit Button */}
            <Button
              size="small"
              type="submit"
              text={isEdit ? "Edit Page" : "Create Page"}
              disabled={pageName === "" || projExist}
              arrIcon
            />
          </div>
        </div>
      </form>
    </GeneralModal>
  );
};

export default CreateLandingPage;
