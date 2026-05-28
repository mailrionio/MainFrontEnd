import usePageMetadata from "@/components/UsePageMetadata";
import SelectField from "@/components/SelectField";
import InputField from "@/components/InputField";
import { ChangeEvent, useState } from "react";
import Button from "@/components/Button";

interface Contact {
  name: string;
  email: string;
}

const Webhook = () => {  
  const [contactFields, setContactFields] = useState<Contact[]>([
    { name: "", email: "" },
  ]);

  const handleContactChange = (
    index: number,
    field: keyof Contact,
    value: string
  ) => {
    const newContactFields = [...contactFields];
    newContactFields[index][field] = value;

    if (
      index === contactFields.length - 1 &&
      newContactFields[index].name.trim() !== "" &&
      newContactFields[index].email.trim() !== ""
    ) {
      newContactFields.push({ name: "", email: "" });
    }

    setContactFields(newContactFields);
  };

  usePageMetadata({
    title: "Add Webhooks integration",
    description: "Add or update your account webhook integration",
  });

  return (
    <div className="flex place-content-center h-[calc(100dvh-80px)] mt-20 px-4 sm:px-6 lg:px-8 py-8 overflow-auto bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      <div className="block h-fit bg-white dark:bg-gray-700 mt-1 shadow-[0px_1px_3px_rgba(0,0,0,0.12),0px_1px_2px_rgba(0,0,0,0.24)] w-[90%] max-w-[1000px] py-4 px-4 md:px-8 rounded-md">
        <div className="flex items-center flex-col">
          <h1 className="text-2xl font-bold">Setup Webhooks Integration</h1>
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
                value={""}
                placeholder={"Enter webhook name"}
                label={"Name"}
                required={true}
              />
              <InputField
                handleChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"request-url"}
                classes={""}
                value={""}
                placeholder={"Enter your URL"}
                label={"Request URL"}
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
                name={"request-method"}
                value={""}
                label={"Request Method"}
                required={true}
                options={["POST", "GET", "PUT", "DELETE"]}
              />
              <SelectField
                handleChange={function (
                  e: ChangeEvent<HTMLSelectElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"request-format"}
                value={""}
                label={"Request Format"}
                required={false}
                options={["JSON", "XML"]}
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
                name={"request-header"}
                value={""}
                label={"Request Header"}
                required={false}
                options={["No Header", "Include Header"]}
              />
              <SelectField
                handleChange={function (
                  e: ChangeEvent<HTMLSelectElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                name={"request-body"}
                value={""}
                label={"Request Body"}
                required={false}
                options={["All body", "Single body"]}
              />
            </div>
            <div className="flex flex-col">
              {contactFields.map((contact, index) => (
                <div
                  className="flex flex-col md:flex-row md:gap-2 items-center"
                  key={index}
                >
                  {/* <div
										// className="div"
										style={{
											width: '100%',
											margin: '5px',
											marginRight: '15px',
										}}
									>
										<label
											style={{ color: 'var(--text-color)' }}
											htmlFor={`name${index}`}
										>
											Field Name {index + 1}
										</label>
										<input
											type="text"
											value={contact.name || ''}
											placeholder={`Enter field name ${index + 1}`}
											onChange={(e) =>
												handleContactChange(index, 'name', e.target.value)
											}
											required
											style={{
												height: '40px',
												padding: '10px',
												borderRadius: '5px',
												border: '1px solid #ccc',
												outline: 'none',
												width: '100%',
												marginBottom: '5px',
											}}
										/>
									</div> */}
                  <InputField
                    handleChange={(e) =>
                      handleContactChange(index, "name", e.target.value)
                    }
                    name={`name${index}`}
                    value={contact.name || ""}
                    placeholder={`Enter field name ${index + 1}`}
                    label={`Field Name ${index + 1}`}
                    required={true}
                  />
                  {/* <div
										className="div"
										style={{
											width: '100%',
											margin: '5px',
										}}
									>
										<label
											style={{ color: 'var(--text-color)' }}
											htmlFor={`email${index}`}
										>
											Field Email {index + 1}
										</label>
										<input
											type="email"
											value={contact.email || ''}
											placeholder={`Enter email ${index + 1}`}
											onChange={(e) =>
												handleContactChange(index, 'email', e.target.value)
											}
											required
											style={{
												height: '40px',
												padding: '10px',
												borderRadius: '5px',
												border: '1px solid #ccc',
												outline: 'none',
												width: '90%',
												marginBottom: '5px',
											}}
										/>
									</div> */}
                  <InputField
                    handleChange={(e) =>
                      handleContactChange(index, "email", e.target.value)
                    }
                    name={`name${index}`}
                    classes={""}
                    value={contact.email || ""}
                    placeholder={`Enter field name ${index + 1}`}
                    label={`Field Name ${index + 1}`}
                    required={true}
                  />
                  {contactFields.length > 1 && (
                    <div
                      className="remove-btn"
                      onClick={() => {
                        const newContactFields = [...contactFields];
                        newContactFields.splice(index, 1);
                        setContactFields(newContactFields);
                      }}
                      style={{
                        position: "absolute",
                        right: "10px",
                        bottom: "3px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        height: "10px",
                        width: "10px",
                        borderRadius: "50%",
                        padding: "16px",
                        color: "red",
                        backgroundColor: "white",
                      }}
                    >
                      X
                    </div>
                  )}
                </div>
              ))}
            </div>
            {/* <div className="items-center">
						<InputField
							handleChange={function (
								e: React.ChangeEvent<HTMLInputElement>
							): void {
								throw new Error('Function not implemented.');
							}}
							name={'daily-sending-limit'}
							classes={'mr-1'}
							value={''}
							placeholder={'leave blank for unlimited'}
							label={'Daily Sending Limit'}
							required={true}
						/>
						<InputField
							handleChange={function (
								e: React.ChangeEvent<HTMLInputElement>
							): void {
								throw new Error('Function not implemented.');
							}}
							name={'send-delay'}
							classes={''}
							value={''}
							placeholder={'leave blank for no delay'}
							label={'Send Delay'}
							required={true}
						/>
					</div> */}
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

export default Webhook;
