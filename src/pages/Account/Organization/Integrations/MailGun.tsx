import usePageMetadata from "@/components/UsePageMetadata";
import SelectField from "@/components/SelectField";
import InputField from "@/components/InputField";
import Button from "@/components/Button";
import { ChangeEvent } from "react";

const MailGun = () => {
  usePageMetadata({
    title: "Add Mailgun integration",
    description: "Add or update your account Mailgun integration",
  });

  return (
    <div className="flex place-content-center h-[calc(100dvh-80px)] mt-20 px-4 sm:px-6 lg:px-8 py-8 overflow-auto bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      <div className="block h-fit bg-white dark:bg-gray-700 mt-1 shadow-[0px_1px_3px_rgba(0,0,0,0.12),0px_1px_2px_rgba(0,0,0,0.24)] w-[90%] max-w-[1000px] py-4 px-4 md:px-8 rounded-md">
        <div className="flex items-center flex-col">
          <h1 className="text-2xl font-bold">Setup MailGun Integration</h1>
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
                name={"account-name"}
                classes={"mr-2"}
                value={""}
                placeholder={"Enter your Aws account name"}
                label={"Account Name"}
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
                name={"private-api-key"}
                classes={"mr-2"}
                value={""}
                placeholder={"Enter your private API key"}
                label={"Private API Key"}
                required={true}
              />
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"from-name"}
                classes={""}
                value={""}
                placeholder={"Enter your name"}
                label={"From Name"}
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
                placeholder={"Enter your email"}
                label={"From Email"}
                required={true}
              />
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"reply-to"}
                classes={""}
                value={""}
                placeholder={"optional"}
                label={"Reply to"}
                required={false}
              />
            </div>
            <div className="flex flex-col md:flex-row md:gap-2 items-center">
              <SelectField
                handleChange={function (
                  e: ChangeEvent<HTMLSelectElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"domains"}
                value={""}
                label={"Domains"}
                required={false}
                options={["domain 1", "domain 2"]}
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

export default MailGun;
