import usePageMetadata from "@/components/UsePageMetadata";
import InputField from "@/components/InputField";
import Button from "@/components/Button";

const SendGrid = () => {
  usePageMetadata({
    title: "Add SendGrid integration",
    description: "Add or update your account sendgrid integration",
  });

  return (
    <div className="flex place-content-center h-[calc(100dvh-80px)] mt-20 px-4 sm:px-6 lg:px-8 py-8 overflow-auto bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      <div className="block h-fit bg-white dark:bg-gray-700 mt-4 shadow-[0px_1px_3px_rgba(0,0,0,0.12),0px_1px_2px_rgba(0,0,0,0.24)] w-[90%] max-w-[1000px] py-4 px-4 md:px-8 rounded-md">
        <div className="flex items-center flex-col">
          <h1 className="text-2xl font-bold">Setup SendGrid Integration</h1>
          <p className="font-medium">Pleaseenter all the necessary information correctly</p>
        </div>
        <form>
          <div>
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
                name={"username"}
                value={""}
                placeholder={"Enter your username"}
                label={"Username"}
                required={true}
              />
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"api-key"}
                classes={""}
                value={""}
                placeholder={"Enter your API Key"}
                label={"API Key"}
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
            <div className="items-center">
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"from-to"}
                classes={""}
                value={""}
                placeholder={"optional"}
                label={"From to"}
                required={false}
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

export default SendGrid;
