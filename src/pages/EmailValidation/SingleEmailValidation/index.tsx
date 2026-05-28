import { useValidateSingleEmail } from "@/services/emailValidation/use-emailValidation";
import ButtonSpinner from "@/components/ButtonSpiner";
import GeneralModal from "@/components/GeneralModal";
import InputField from "@/components/InputField";
import { validateEmail } from "@/helpers";
import Button from "@/components/Button";
import { useState } from "react";
import { toast } from "sonner";

interface Props {
  handleClose: () => void;
}

function SingleEmailValidation({ handleClose }: Props) {
  const { mutateAsync, isPending: isLoading } = useValidateSingleEmail();
  const [verifyEmail, setVerifyEmail] = useState<string>("");
  const [singleEmailData, setSingleEmailData] = useState<{
    status: string;
    remark: string;
  }>({
    status: "",
    remark: "",
  });

  const handleValidateSingleEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSingleEmailData({} as any);

    if (!validateEmail(verifyEmail)) {
      toast.error("Invalid email");
      return;
    }

    try {
      const res = await mutateAsync(verifyEmail);
      if (res) {
        setSingleEmailData({
          status: res.status,
          remark: res.message,
        });
        setVerifyEmail("");
        toast.success("Email verified successfully");
      }
    } catch (error) {
      toast.error("Failed to validate email");
    }
  };

  return (
    <GeneralModal
      title="Single Email Verification"
      handleClose={handleClose}
      width="450px"
      height={singleEmailData.status ? "450px" : "350px"}
    >
      <form
        onSubmit={handleValidateSingleEmail}
        className="flex flex-col items-center space-y-6 px-6 pt-8"
      >
        <h3 className="text-lg font-semibold text-primary">
          Enter email address
        </h3>

        <InputField
          placeholder="Enter email address"
          type="text"
          name="email"
          label="Email"
          value={verifyEmail}
          required
          handleChange={(e) => setVerifyEmail(e.target.value)}
        />

        {/* Submit Button */}
        <div className="w-full">
          {isLoading ? (
            <div className="flex justify-center py-2">
              <ButtonSpinner />
            </div>
          ) : (
            <Button text="Validate" type="submit" className="w-full mt-2" />
          )}
        </div>

        {/* Result */}
        {singleEmailData.status && (
          <div className="w-full space-y-3 mt-6 text-center">
            <div>
              <p className="text-base font-semibold text-primary">
                Status:{" "}
                <span className="font-normal text-muted">
                  {singleEmailData.status}
                </span>
              </p>
            </div>
            <div>
              <p className="text-base font-semibold text-primary">
                Remark:{" "}
                <span className="font-normal text-muted">
                  {singleEmailData.remark}
                </span>
              </p>
            </div>
          </div>
        )}
      </form>
    </GeneralModal>
  );
}

export default SingleEmailValidation;