import { useOrganizationContext } from "@/context/OrganizationContext";
import HeadingEffect from "@/components/TransitionEffects/Heading";
import { Link, useNavigate, useParams } from "react-router-dom";
import usePageMetadata from "@/components/UsePageMetadata";
import { SelectSingleFile } from "@/components/DragNdrop";
import GeneralModal from "@/components/GeneralModal";
import { BsArrowLeft } from "react-icons/bs";
import {
  useAddContactToListManually,
  useAddContactViaExcelUpload,
  useShowListContacts,
  useViewOrganizationLists,
} from "@/services/listManagement/use-list";
import Button from "@/components/Button";
import { useState } from "react";
import { toast } from "sonner";
import InputField from "@/components/InputField";
import { MdClose } from "react-icons/md";

interface Contact {
  name: string;
  email: string;
}

const AddContact = () => {
  const { id, listId } = useParams<string>();
  const [contactFields, setContactFields] = useState<Contact[]>([
    { name: "", email: "" },
  ]);
  const {
    selectedOrganization: { id: orgID },
  } = useOrganizationContext();
  const { data: selectedLists } = useViewOrganizationLists(orgID);
  const [selectedCSV, setSelectedCSV] = useState<File>(undefined as any);
  const [useCSV, setUseCSV] = useState<boolean>(false);
  const { mutateAsync: addManualMutation, isPending: isLoadingAddContact } =
    useAddContactToListManually();
  const { mutateAsync: addCSVMutation, isPending: isLoadingUpExcel } =
    useAddContactViaExcelUpload();
  const { refetch: refetchContacts } = useShowListContacts(listId!);
  const navigate = useNavigate();

  usePageMetadata({
    title: `Add contact to list | Mailrion`,
    description: "Expand your contact databases",
  });

  const handleContactChange = (
    index: number,
    field: keyof Contact,
    value: string
  ) => {
    const newContactFields = [...contactFields];
    newContactFields[index][field] = value;

    if (
      index === contactFields.length - 1 &&
      newContactFields[index].name.trim() !== "" &&
      newContactFields[index].email.trim() !== ""
    ) {
      newContactFields.push({ name: "", email: "" });
    }

    setContactFields(newContactFields);
  };

  const addContactManually = async () => {
    const hasEmptyFields =
      contactFields[0].name.trim() === "" &&
      contactFields[0].email.trim() === "";

    if (hasEmptyFields) {
      toast.error("Input fields are required");
      return;
    }

    const validContacts = contactFields.filter(
      (contact) => contact.name.trim() !== "" && contact.email.trim() !== ""
    );
    let successfulAdditions = 0;
    if (!selectedLists || !listId) return;

    for (const contact of validContacts) {
      await addManualMutation({
        name: contact.name,
        email: contact.email,
        lists: listId,
      });

      successfulAdditions++;
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    if (successfulAdditions !== 0) {
      refetchContacts();
      navigate(`/organization/${id}/list-management`);
    }
  };

  const handleAddContactsViaCSV = async () => {
    if (selectedCSV === undefined) {
      toast.error("Please select an file");
      return;
    }
    let successfulAdditions = 0;
    if (!selectedLists) return;

    for (const list of selectedLists?.data) {
      await addCSVMutation({
        excel: selectedCSV,
        email: "",
        lists: list.id as string,
      });

      successfulAdditions++;
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    if (successfulAdditions !== 0) {
      // Reset state
      setSelectedCSV(undefined as any);
      setUseCSV(false);
      
      // Use window.location to force a full page reload and ensure fresh data
      window.location.href = `/organization/${id}/list-management`;
    } else {
      setSelectedCSV(undefined as any);
    }
  };

  return (
    <div className="text-gray-700 dark:text-gray-200">
      {useCSV && (
        <GeneralModal
          title="Upload Excel File"
          width="600px"
          height="400px"
          handleClose={() => {
            setUseCSV(false);
            setSelectedCSV({} as File);
          }}
        >
          <p>
            Upload an excel file containing the contacts you want to add to your
            list(s)
          </p>
          <p className="text-primary text-xs font-bold mb-2.5">
            Note: The file must have the following columns: Name, Email, and
            Custom field used as placeholder.
          </p>

          <SelectSingleFile
            onFileSelected={setSelectedCSV}
            accept=".csv,.xls,.xlsx"
          />

          {selectedCSV !== undefined && (
            <div className="flex justify-between items-center p-4">
              <div />
              <div className="flex items-center gap-2">
                <Button
                  text="Cancel"
                  variant="outline"
                  onClick={() => {
                    setUseCSV(false);
                    setSelectedCSV({} as File);
                  }}
                  loading={isLoadingUpExcel}
                />
                <Button
                  text={isLoadingUpExcel ? "Saving..." : "Save"}
                  onClick={handleAddContactsViaCSV}
                  loading={isLoadingUpExcel}
                />
              </div>
            </div>
          )}
        </GeneralModal>
      )}

      <div className="border-b p-4 border-gray-200 dark:border-gray-700">
        <HeadingEffect>
          <h1 className="max-w-7xl mx-auto flex items-center text-2xl md:mb-2 font-semibold">
            <Link to={`/organization/${id}/list-management`} className="mr-2">
              <BsArrowLeft />
            </Link>
            Add contact
          </h1>
        </HeadingEffect>
        <p className="">Expand your contact database</p>
      </div>

      <div className="p-4 h-full">
        {contactFields.map((contact, index) => (
          <div
            className="flex-wrap md:flex-nowrap flex items-start md:gap-4 md:mb-2"
            key={index}
          >
            <div className="w-full">
              <InputField
                name={`Name ${index + 1}`}
                label={`Name ${index + 1}`}
                type="text"
                value={contact.name || ""}
                placeholder={`Enter name ${index + 1}`}
                handleChange={(e) =>
                  handleContactChange(index, "name", e.target.value)
                }
                required
              />
            </div>

            <div className="w-full">
              <InputField
                label={`Email ${index + 1}`}
                name={`Email ${index + 1}`}
                type="email"
                value={contact.email || ""}
                placeholder={`Enter email ${index + 1}`}
                handleChange={(e) =>
                  handleContactChange(index, "email", e.target.value)
                }
                required
              />
            </div>

            {contactFields.length > 1 && (
              <button
                title="remove contact"
                onClick={() => {
                  const newContactFields = [...contactFields];
                  newContactFields.splice(index, 1);
                  setContactFields(newContactFields);
                }}
                className="flex-none cursor-pointer flex items-center justify-center text-white bg-primary hover:bg-primary-dark rounded-full h-8 w-8 mt-2 md:mt-14 transition-colors duration-200"
              >
                <MdClose />
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="p-4 space-y-3">
        <h3 className="text-lg font-semibold">
          How do you want to add contacts?
        </h3>
        <div className="flex items-center gap-3">
          <Button
            size="small"
            text={isLoadingAddContact ? "Adding..." : "One by one"}
            variant="outline"
            onClick={addContactManually}
            loading={isLoadingAddContact}
          />
          <Button
            size="small"
            text={isLoadingAddContact ? "Uploading..." : "Upload a file"}
            onClick={() => setUseCSV(true)}
            loading={isLoadingAddContact}
          />
        </div>
      </div>
    </div>
  );
};

export default AddContact;
