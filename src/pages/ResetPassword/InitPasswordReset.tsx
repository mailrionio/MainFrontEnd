import { useStartPasswordReset } from "@/services/auth/use-auth";
import usePageMetadata from "@/components/UsePageMetadata";
import ButtonSpinner from "@/components/ButtonSpiner";
import InputField from "@/components/InputField";
import { useNavigate } from "react-router-dom";
import Button from "@/components/Button";
import { useState } from "react";
import { toast } from "sonner";

type props = {
  activePage: (active: string) => void;
};

export function InitPasswordReset({ activePage }: props) {
  const [initEmail, setInitEmail] = useState<string>("");
  const { mutateAsync, isPending: isLoading } = useStartPasswordReset();
  const navigate = useNavigate();

  const initPassReset = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!initEmail.trim()) return;
    mutateAsync(initEmail);
    toast.success("We have sent you a reset link");
    activePage("verify-otp"); // Change the active tab to verify-otp page when the email is sent successfully.
    navigate(`/reset-password?next=verify-otp&altEmail=${initEmail}`);
  };

  usePageMetadata({
    title: "Reset Password",
    description: "Reset your password",
  });

  return (
    <div className="w-full">
      <p className="text-gray-600 dark:text-gray-300 mb-4">
        Enter your alternate email to begin password reset procedure.
      </p>
      <form onSubmit={initPassReset} className="space-y-4">
        <InputField
          type="email"
          placeholder="example@mailrion.io"
          handleChange={(e) => setInitEmail(e.target.value)}
          name="initEmail"
          value={initEmail}
          label="Alternate Email"
          required
        />

        <Button
          fullWidth
          text="Send a reset link"
          type="submit"
          loading={isLoading}
        />
      </form>
    </div>
  );
}
