import ButtonSpinner from "@/components/ButtonSpiner";
import GeneralModal from "@/components/GeneralModal";
import InputField from "@/components/InputField";
import Button from "@/components/Button";
import { ChangeEvent } from "react";
import { toast } from "sonner";

interface Props {
  loading: string;
  email: string;
  verifyPass: string;
  handleClose: () => void;
  handleSubmit: (e: ChangeEvent<HTMLFormElement>) => Promise<void>;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const DeleteOrganization = ({
  loading,
  email,
  verifyPass,
  handleClose,
  handleSubmit,
  handleChange,
}: Props) => {
  return (
    <GeneralModal
      title="Verify your identity"
      width="500px"
      height="350px"
      handleClose={handleClose}
    >
      {loading === "verify" ? (
        <ButtonSpinner />
      ) : (
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <p className="text-gray-600 dark:text-gray-300">
            Enter your password to confirm that you want to delete this
            organization.
          </p>

          <InputField
            label="Email"
            placeholder="Enter your email"
            handleChange={() => toast.error("Email cannot be changed.")}
            classes="opacity-50 cursor-not-allowed"
            name="email"
            type="email"
            value={email}
            required
          />

          <InputField
            label="Password"
            placeholder="Enter your password"
            handleChange={handleChange}
            autoComplete="new-password"
            name="verify-password"
            type="password"
            value={verifyPass}
            required
          />

          <div className="flex justify-end items-center mt-4">
            <div className="flex gap-2">
              <Button
                text="Cancel"
                variant="outline"
                onClick={handleClose}
                disabled={loading === "verify"}
              />
              <Button
                text={loading === "verify" ? "Verifying..." : "Verify"}
                type="submit"
                loading={loading === "verify"}
              />
            </div>
          </div>
        </form>
      )}
    </GeneralModal>
  );
};

export default DeleteOrganization;
