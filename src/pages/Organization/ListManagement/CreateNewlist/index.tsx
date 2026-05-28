import GeneralModal from "@/components/GeneralModal";
import InputField from "@/components/InputField";
import { ChangeEvent, useState } from "react";

import {
  useCreateList,
  useViewOrganizationLists,
} from "@/services/listManagement/use-list";
import Button from "@/components/Button";

interface props {
  handleClose: () => void;
  orgID: string;
}

const CreateNewlist = ({ handleClose, orgID }: props) => {
  const [listname, setListName] = useState<string>("");
  const [isLoading, setIsloading] = useState<boolean>(false);
  const createListMutation = useCreateList();
  const listsQuery = useViewOrganizationLists(orgID);

  const createList = async (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsloading(true);
    await createListMutation.mutateAsync({
      title: listname,
      organization: orgID,
    });
    await listsQuery.refetch();
    setIsloading(false);
    handleClose();
  };

  return (
    <GeneralModal
      title="Create New List"
      width="700px"
      height="280px"
      subTitle="Provide details about this list"
      handleClose={handleClose}
    >
      <form className="flex flex-col space-y-4" onSubmit={createList}>
        <InputField
          handleChange={(e) => setListName(e.target.value)}
          name="listname"
          classes=""
          type="text"
          value={listname}
          placeholder="List name"
          label="List name"
          required
        />

        <div className="flex justify-between items-center mt-4">
          <div />
          <div className="flex items-center gap-3">
            <Button
              text="Cancel"
              variant="outline"
              onClick={handleClose}
              disabled={isLoading}
            />
            <Button
              text={isLoading ? "Creating..." : "Create list"}
              arrIcon
              type="submit"
              loading={isLoading}
            />
          </div>
        </div>
      </form>
    </GeneralModal>
  );
};
export default CreateNewlist;
