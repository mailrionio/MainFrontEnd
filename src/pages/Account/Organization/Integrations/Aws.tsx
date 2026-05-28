import usePageMetadata from "@/components/UsePageMetadata";
import InputField from "@/components/InputField";
import Button from "@/components/Button";

const Aws = () => {
  usePageMetadata({
    title: "Add AWS integration",
    description: "Add or update your account AWS integration",
  });

  return (
    <div className="flex place-content-center h-[calc(100dvh-80px)] mt-20 px-4 sm:px-6 lg:px-8 py-8 overflow-auto bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      <div className="block h-fit bg-white dark:bg-gray-700 mt-1 shadow-[0px_1px_3px_rgba(0,0,0,0.12),0px_1px_2px_rgba(0,0,0,0.24)] w-[90%] max-w-[1000px] py-4 px-4 md:px-8 rounded-md">
        <div className="flex items-center flex-col">
          <h1 className="text-2xl font-bold">Setup AWS Integration</h1>
          <p className="font-medium">Please enter all the necessary information correctly</p>
        </div>
        <form>
          <div className="">
            <div className="">
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"account-name"}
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
                name={"from-name"}
                classes={""}
                value={""}
                placeholder={"Enter your name"}
                label={"From name"}
                required={true}
              />
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"from-email"}
                classes={""}
                value={""}
                placeholder={"Enter your email"}
                label={"From email"}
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
                name={"reply-to"}
                value={""}
                placeholder={"optional"}
                label={"Reply to"}
                required={false}
              />
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"hostname"}
                classes={""}
                value={""}
                placeholder={"Hostname"}
                label={"Hostname"}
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
                name={"access-key"}
                value={""}
                placeholder={"Enter access API key ID"}
                label={"Access key ID"}
                required={true}
              />
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"secret-access-key"}
                value={""}
                placeholder={"Enter secret access key"}
                label={"Secret Access Key"}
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
                name={"sending-delay"}
                value={""}
                placeholder={"Leave blank for no delay"}
                label={"Send delay (in miliseconds)"}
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

export default Aws;
