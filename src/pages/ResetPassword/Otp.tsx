import InputField from "@/components/InputField";
import { useTimer } from "@/components/Timer";
import { useQueryParams } from "@/helpers";
import Button from "@/components/Button";
import {
  useStartPasswordReset,
  useVerifyPasswordResetCodeOTP,
} from "@/services/auth/use-auth";
import { useState } from "react";

type props = {
  activePage: (active: string) => void;
};

export function EnterOTP({ activePage }: props) {
  const [otp, setOtp] = useState<string>("");
  const { mutateAsync, isPending: isLoading } = useStartPasswordReset();
  const { mutateAsync: verifyOTP, isPending: isLoadingReset } =
    useVerifyPasswordResetCodeOTP();

  const altEmail = useQueryParams("altEmail");
  const count = useTimer({
    initialCount: 30,
    mode: "countdown",
    // onComplete: () => alert('Countdown finished!'),
  });

  const handleVerifyOTP = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!otp.trim()) return;
    verifyOTP({ code: otp, email: altEmail as string });
    activePage("create-new-password");
  };

  return (
    <div className="w-full">
      <p className="text-gray-600 dark:text-gray-300 mb-4">
        Enter the OTP sent to your alternate email
      </p>
      <form onSubmit={handleVerifyOTP} className="space-y-4">
        <InputField
          type="text"
          placeholder="123456"
          handleChange={(e) => setOtp(e.target.value)}
          name={"otp"}
          classes={""}
          value={otp}
          label={"Enter OTP"}
          required={true}
        />
        <p className="text-sm text-gray-600 dark:text-gray-300 -mt-2">
          Code didn’t arrive?{" "}
          {count >= 1 ? (
            <b className="font-semibold">resend OTP in {count}</b>
          ) : (
            <button
              type="button"
              onClick={async () => {
                mutateAsync(altEmail as string);
              }}
              className="font-semibold underline cursor-pointer"
            >
              resend
            </button>
          )}
        </p>

        <Button
          className="w-full"
          text="Verify OTP"
          type="submit"
          loading={isLoading || isLoadingReset}
        />
      </form>
    </div>
  );
}
