import usePageMetadata from "@/components/UsePageMetadata";
import InputField from "@/components/InputField";
import SelectField from "@/components/SelectField";
import { useUtil } from "@/context/UtilProvider";
import Button from "@/components/Button";
import { ChangeEvent } from "react";

const Smtp = () => {
  usePageMetadata({
    title: "Add SMTP integration",
    description: "Add or update your account SMTP integration",
  });
  const { theme } = useUtil();

  return (
    <div className="flex place-content-center h-[calc(100dvh-80px)] mt-20 px-4 sm:px-6 lg:px-8 py-8 overflow-auto bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      <div className="block h-fit bg-white dark:bg-gray-700 mt-1 shadow-[0px_1px_3px_rgba(0,0,0,0.12),0px_1px_2px_rgba(0,0,0,0.24)] w-[90%] max-w-[1000px] py-4 px-4 md:px-8 rounded-md">
        <div className="flex items-center flex-col">
          <h1 className="text-2xl font-bold">Setup SMTP Integration</h1>
          <p className="font-medium">Please enter all the necessary information correctly</p>
        </div>
        <form>
          <div>
            <div className="flex flex-col md:flex-row md:gap-2 items-center">
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"name"}
                classes={"mr-2"}
                value={""}
                placeholder={"Enter SMTP name"}
                label={"Name"}
                required={true}
              />
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"host"}
                classes={""}
                value={""}
                placeholder={"Outgoing mail server domain"}
                label={"SMTP Host"}
                required={true}
              />
            </div>
            <div className="flex flex-col md:flex-row md:gap-2 items-center">
              <SelectField
                handleChange={function (
                  e: ChangeEvent<HTMLSelectElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                classes="mr-2"
                name={"encryption"}
                value={""}
                label={"Encryption"}
                required={true}
                options={["none", "sha256", "standard encryption"]}
              />
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"port"}
                classes={""}
                value={""}
                placeholder={"for example: 456"}
                label={"SMTP Port"}
                required={true}
              />
            </div>
            <div className="flex flex-col md:flex-row md:gap-2 items-center">
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"username"}
                classes={"mr-2"}
                value={""}
                placeholder={"for example: user@domain"}
                label={"SMTP Username"}
                required={true}
              />
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"password"}
                classes={""}
                value={""}
                placeholder={"password"}
                label={"SMTP Password"}
                required={true}
              />
            </div>
            <div className="flex flex-col md:flex-row md:gap-2 items-center">
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"from-email"}
                classes={"mr-2"}
                value={""}
                placeholder={"do not include domain"}
                label={"SMTP From Email"}
                required={true}
              />
              <SelectField
                handleChange={function (
                  e: ChangeEvent<HTMLSelectElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"domain"}
                value={""}
                label={"Domain"}
                required={false}
                options={["domain 1", "domain 2"]}
              />
            </div>
            <div className="flex flex-col md:flex-row md:gap-2 items-center">
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"smtp-reply-email"}
                classes={"mr-2"}
                value={""}
                placeholder={"Enter email where you'd like to replies to"}
                label={"SMTP Reply To Email"}
                required={true}
              />
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"hourly-send-limit"}
                classes={""}
                value={""}
                placeholder={"leave blank for unlimited"}
                label={"Hourly Sending Limit"}
                required={true}
              />
            </div>
            <div className="flex flex-col md:flex-row md:gap-2 items-center">
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"daily-sending-limit"}
                classes={"mr-2"}
                value={""}
                placeholder={"leave blank for unlimited"}
                label={"Daily Sending Limit"}
                required={true}
              />
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"send-delay"}
                classes={""}
                value={""}
                placeholder={"leave blank for no delay"}
                label={"Send Delay"}
                required={true}
              />
            </div>
          </div>
          <div className="flex justify-center md:justify-end mt-2">
            <div />
            <div className="flex items-center">
              <Button
                text="Cancel"
                variant="outline"
                to={"/account-settings"}
              />
              <Button text="Add Integration" type="submit" />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Smtp;
