import GeneralModal from "@/components/GeneralModal";
import SelectField from "@/components/SelectField";
import InputField from "@/components/InputField";
import Button from "@/components/Button";
import { useState } from "react";

interface Props {
  handleClose: () => void;
}

const AddMember = ({ handleClose }: Props) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [country, setCountry] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <GeneralModal
      title="Add A New white label member"
      subTitle="The new user will have access to login into your app"
      width="650px"
      height="550px"
      handleClose={handleClose}
    >
      <InputField
        label="Member fullname"
        placeholder="Enter name"
        handleChange={(e) => setName(e.target.value)}
        name={"member_fullname"}
        classes={""}
        value={name}
        required={true}
      />
      <InputField
        label="Member email"
        placeholder="Enter emsil"
        handleChange={(e) => setEmail(e.target.value)}
        name={"member_email"}
        classes={""}
        value={email}
        required={true}
      />
      <InputField
        label="Member access password"
        placeholder="Enter name"
        handleChange={(e) => setPassword(e.target.value)}
        name={"password"}
        classes={""}
        type={showPassword ? "text" : "password"}
        value={password}
        togglePassword={() => setShowPassword(!showPassword)}
        required={true}
      />
      <SelectField
        handleChange={(e) => setCountry(e.target.value)}
        name={"country"}
        value={country}
        label={"Country"}
        required={true}
        options={["Nigeria"]}
      />
      <p>
        Set a default password for your user, advice them to change their
        password once they verify their email address
      </p>
      <div className="flex justify-center md:justify-end mt-2">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="px-4"
            onClick={handleClose}
            text="Cancel"
          />
          <Button className="px-4" text="Save" />
        </div>
      </div>
    </GeneralModal>
  );
};

export default AddMember;
