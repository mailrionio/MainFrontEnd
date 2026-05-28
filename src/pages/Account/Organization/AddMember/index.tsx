import { useOrganizationContext } from "@/context/OrganizationContext";
import GeneralModal from "@/components/GeneralModal";
import InputField from "@/components/InputField";
import {
  useAddUserToOrganization,
  useToggleUsersMailDefault,
} from "@/services/organization/use-organization";
import { ChangeEvent, useState } from "react";
import Checkbox from "@/components/CheckBox";
import Button from "@/components/Button";
import { toast } from "sonner";

interface props {
  orgId: string;
  orgHost: string;
  handleClose: () => void;
}

const AddMember = ({ handleClose, orgId, orgHost }: props) => {
  const addUserToOrganization = useAddUserToOrganization(orgId);
  const toggleUsersMailDefault = useToggleUsersMailDefault();
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [togglePassword, setTogglePassword] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [makeAdmin, setMakeAdmin] = useState<boolean>(false);
  const [alt_email, setAlt_email] = useState<string>("");
  const { members } = useOrganizationContext();

  const handleAddMember = async (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    if (!name || !email || !password || !alt_email) {
      toast.error("All fields are required");
      setLoading(false);
      return;
    }

    if (password.length < 8) {
      toast.error("Password should be at least 8 characters long");
      setLoading(false);
      return;
    }

    const memberData = {
      name,
      email: `${email}@${orgHost}`,
      alternate_email: alt_email,
      password,
    };

    await addUserToOrganization.mutateAsync(memberData);

    if (makeAdmin) {
      await toggleUsersMailDefault.mutateAsync({
        email: `${email}@${orgHost}`,
        status: "1",
      });
      // set back other emails in that organization members to 0
      for (const member of members) {
        await toggleUsersMailDefault.mutateAsync({
          email: member.email,
          status: "0",
        });
      }
    }

    setLoading(false);
    handleClose();
  };

  return (
    <GeneralModal
      title="Add team member"
      subTitle="Member details"
      handleClose={handleClose}
    >
      <form className="space-y-3 text-gray-700 dark:text-gray-300" onSubmit={handleAddMember}>
        <InputField
          handleChange={(e) => setName(e.target.value)}
          name="name"
          classes={""}
          value={name}
          placeholder="Member name"
          label="Name"
          required={true}
          type="text"
        />

        <div className="w-full">
          {/* Label */}
          <label
            htmlFor="email"
            className="block text-base font-medium"
          >
            Email
            <span className="text-red-600 ml-1">*</span>
          </label>
          {/* Input Container */}
          <div className="mt-1.5 relative">
            <div className="flex items-center rounded-lg border border-gray-300 bg-white dark:border-gray-600 dark:bg-gray-800 hover:border-primary dark:hover:border-primary-dark focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/30 transition-all duration-200 overflow-hidden">
              <InputField
                type="text"
                name="email"
                placeholder="Member email"
                autoComplete="off"
                value={email}
                handleChange={(e) => setEmail(e.target.value)}
                classes="!-m-0.5 !h-full"
                hideInputStyle
                required
              />
              <label
                htmlFor="email"
                className="px-3.5 py-2.5 text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700 border-r border-gray-300 dark:border-gray-600 rounded-l-lg"
              >
                @{orgHost}
              </label>
            </div>
          </div>
        </div>

        <InputField
          handleChange={(e) => setAlt_email(e.target.value)}
          name="alt_email"
          classes={""}
          value={alt_email}
          placeholder="Member name"
          label="Alternate Email"
          required={true}
          type="text"
        />
        <InputField
          handleChange={(e) => setPassword(e.target.value)}
          name="password"
          classes={""}
          value={password}
          placeholder="Member password"
          label="Password"
          required={true}
          type={togglePassword ? "text" : "password"}
          togglePassword={() => setTogglePassword(!togglePassword)}
        />
        <div className="flex items-center">
          <Checkbox
            id="makeAdmin"
            checked={makeAdmin}
            onChange={() => setMakeAdmin((prev) => !prev)}
          />
          <label className="ml-1 -mt-1" htmlFor="makeAdmin">
            Make primary email
          </label>
        </div>
        <div className="flex items-center justify-center">
          <div className="flex items-center gap-1">
            <Button
              text="Cancel"
              variant="outline"
              type="button"
              onClick={handleClose}
            />
            <Button
              text={loading ? "Adding..." : "Done"}
              className=""
              type="submit"
              loading={loading}
            />
          </div>
        </div>
      </form>
    </GeneralModal>
  );
};

export default AddMember;
