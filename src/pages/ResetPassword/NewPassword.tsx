import { useResetPassword } from "@/services/auth/use-auth";
import InputField from "@/components/InputField";
import { useQueryParams } from "@/helpers";
import Button from "@/components/Button";
import { useState } from "react";
import { toast } from "sonner";

export function ChooseNewPassword() {
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const { mutateAsync, isPending: isLoading } = useResetPassword();
  const altEmail = useQueryParams("altEmail");

  const createNewPassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newPassword.trim() !== confirmPassword.trim()) {
      toast.error("Passwords do not match");
      return;
    }

    mutateAsync({
      password: newPassword,
      password_confirmation: confirmPassword,
      email: altEmail as string,
    });
  };

  return (
    <div className="w-full">
      <p className="text-gray-600 dark:text-gray-300 mb-4">
        Enter your new password
      </p>
      <form onSubmit={createNewPassword} className="space-y-4">
        <InputField
          type="password"
          placeholder="Enter your new password"
          handleChange={(e) => setNewPassword(e.target.value)}
          name="new-password"
          value={newPassword}
          label="New Password"
          required
        />
        <InputField
          type="password"
          placeholder="Confirm your new password"
          handleChange={(e) => setConfirmPassword(e.target.value)}
          name="confirm-password"
          value={confirmPassword}
          label="Confirm Password"
          required
        />

        <Button
          fullWidth
          text="Reset password"
          type="submit"
          loading={isLoading}
        />
      </form>
    </div>
  );
}
