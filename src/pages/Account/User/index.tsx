import DeleteConfirmation from "@/components/DeleteConfirmation";
import GeneralModal from "@/components/GeneralModal";
import InputField from "@/components/InputField";
import { useUser } from "@/context/AppProvider";
import { useNavigate } from "react-router-dom";
import { ChangeEvent, useState } from "react";
import { API } from "@/services/axios/axios";
import Button from "@/components/Button";
import { MdEdit } from "react-icons/md";
import {
  useDeleteUserAccount,
  useUpdateAlternateEmail,
  useUpdateUserAccount,
} from "@/services/auth/use-auth";
import { toast } from "sonner";

const UserSettings = () => {
  const {
    user: {
      email,
      id: userId,
      name,
      alternate_email,
      to_be_deleted,
      deletion_date,
    },
  } = useUser();
  const navigate = useNavigate();
  const [updateUser, setUpdateUser] = useState<{
    name: string;
    email: string;
    alternate_email: string;
    password: string;
    confirmPassword?: string;
  }>({
    name: name || "",
    email: email || "",
    alternate_email: "",
    password: "",
    confirmPassword: "",
  });
  const [editInfo, setEditInfo] = useState<boolean>(false);
  const [togglePassword, setTogglePassword] = useState<boolean>(false);
  const [deleteUser, setDeleteUser] = useState<string>("null");
  const [verifyPass, setVerifyPass] = useState<string>("");
  const [loading, setLoading] = useState<string>("null");
  const [isLoading, setIsLoading] = useState(false);
  const deleteUserAccount = useDeleteUserAccount();
  const updateUserAccount = useUpdateUserAccount();
  const updateAlternateEmail = useUpdateAlternateEmail();

  const handleChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUpdateUser({ ...updateUser, [name]: value });
  };

  const handleVerifyIdentity = async (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (verifyPass === "") {
        toast.info("Please enter your password.");
      } else {
        const res = await API.post("/login", { email, password: verifyPass });
        if (res?.status === 200 || res?.status === 201) {
          setDeleteUser("delete");
          setLoading("null");
        }
      }
      setLoading("verify");
    } catch (error) {
      toast.error("An Error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelUser = async () => {
    setLoading("delete");
    deleteUserAccount.mutate(userId as unknown as string, {
      onSuccess: () => {
        setLoading("null");
        setDeleteUser("null");
        toast.success("Account deleted successfully.");
        navigate("/login");
      },
      onSettled: () => {
        setLoading("null");
      },
    });
  };

  const handleUpdateAccount = async (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading("update");
    const { name, email, alternate_email, password, confirmPassword } =
      updateUser;
    if (name === "" || password === "") {
      toast.error("Please a new name and password");
      setLoading("null");
    } else if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      setLoading("null");
    } else {
      // update account details
      updateUserAccount.mutate(
        {
          id: userId as unknown as string,
          payload: {
            id: userId as unknown as string,
            data: {
              name,
              password,
              password_confirmation: confirmPassword as string,
            },
          },
        },
        {
          onSuccess: () => {
            // update alternate email next
            updateAlternateEmail.mutate(
              { email, alternate_email },
              {
                onSuccess: () => {
                  toast.success("Account updated successfully.");
                  setEditInfo(false);
                  setLoading("null");
                },
                onSettled: () => setLoading("null"),
              }
            );
          },
          onSettled: () => {
            // in case update account fails
            setLoading("null");
          },
        }
      );
    }
    setLoading("null");
  };

  const handleRestoreAccount = async () => {
    const res = await API.post("/creates/users/accounts", {
      email,
      name,
      password: verifyPass,
    });
    if (res?.status === 200 || res?.status === 201) {
      toast.success("Account restoration scheduled successfully.");
    }
  };

  return (
    <div className="text-gray-600 dark:text-gray-300">
      {deleteUser === "delete" && (
        <DeleteConfirmation
          actionBtnClick={handleDelUser}
          content="Are you sure you want to delete your account? All of your data, including projects, organizations, and account information, will be permanently deleted after 30 days. You can cancel the deletion at any time before then."
          handleClose={() => setDeleteUser("null")}
          isLoading={loading === "delete" ? true : false}
          title="Delete your account"
          width="500px"
          height="300px"
        />
      )}
      {deleteUser === "verify-identity" && (
        <GeneralModal
          title="Verify your identity"
          width="500px"
          height="300px"
          handleClose={() => setDeleteUser("null")}
        >
          <form className="verify-identity" onSubmit={handleVerifyIdentity}>
            <p>
              Enter your password to confirm that you want to delete your
              account.
            </p>
            <InputField
              label="Email"
              placeholder="Enter your email"
              handleChange={() => toast.error("Email cannot be changed.")}
              name={"email"}
              type={"email"}
              value={email}
              required={true}
            />
            <InputField
              label="Password"
              placeholder="Enter your password"
              handleChange={(e: ChangeEvent<HTMLInputElement>) =>
                setVerifyPass(e.target.value)
              }
              autoComplete="new-password"
              classes=""
              name={"verify-password"}
              type={"password"}
              value={verifyPass}
              required={true}
            />
            <div className="flex justify-center items-center mt-2">
              <Button
                size="small"
                text="Cancel"
                variant="outline"
                loading={isLoading}
                onClick={() => setDeleteUser("null")}
              />
              <Button
                size="small"
                type="submit"
                loading={isLoading}
                text={isLoading ? "Verifying..." : "Verify"}
              />
            </div>
          </form>
        </GeneralModal>
      )}
      <div className="flex items-center justify-between mb-2 text-gray-400 dark:text-gray-100">
        <h3>Edit your information</h3>
        {!editInfo && (
          <div
            className="flex items-center gap-1 cursor-pointer hover:text-primary-dark"
            onClick={() => setEditInfo(true)}
          >
            <MdEdit />
            Edit
          </div>
        )}
      </div>
      <form onSubmit={handleUpdateAccount}>
        <InputField
          label="Name"
          placeholder="Enter your name"
          handleChange={(e: ChangeEvent<HTMLInputElement>) => handleChange(e)}
          name={"name"}
          classes={editInfo ? "" : "disabled"}
          disabled={!editInfo}
          value={editInfo ? updateUser.name : name}
          required={false}
        />
        <InputField
          label="Email"
          placeholder="Enter your email"
          handleChange={() =>
            toast.error("You cannot change your email here, contact support")
          }
          name={"email"}
          classes={editInfo ? "" : "disabled"}
          disabled={!editInfo}
          value={editInfo ? updateUser.email : email}
          required={false}
        />
        <InputField
          label="Alternate email"
          placeholder="Enter your new alternate email"
          handleChange={(e: ChangeEvent<HTMLInputElement>) => handleChange(e)}
          name={"alternate_email"}
          classes={editInfo ? "" : "disabled"}
          disabled={!editInfo}
          value={
            editInfo ? updateUser.alternate_email : (alternate_email as string)
          }
          required={false}
        />
        <InputField
          label="Password"
          placeholder="Enter new password"
          handleChange={(e: ChangeEvent<HTMLInputElement>) => handleChange(e)}
          name={"password"}
          classes={editInfo ? "" : "disabled"}
          disabled={!editInfo}
          type={togglePassword ? "text" : "password"}
          value={editInfo ? updateUser.password : "*********"}
          required={false}
          togglePassword={() => setTogglePassword(!togglePassword)}
        />
        <InputField
          label="Confirm password"
          placeholder="confirm password"
          handleChange={(e: ChangeEvent<HTMLInputElement>) => handleChange(e)}
          name={"confirmPassword"}
          classes={editInfo ? "" : "disabled"}
          disabled={!editInfo}
          type={togglePassword ? "text" : "password"}
          value={
            editInfo ? (updateUser.confirmPassword as string) : "*********"
          }
          required={false}
        />
        {editInfo && (
          <div className="flex justify-center mt-3">
            <div className="flex items-center gap-2">
              <Button
                text="Cancel"
                variant="outline"
                className="px-3"
                loading={loading === "update"}
                onClick={() => setEditInfo(false)}
              />
              <Button text="Save" className="px-3" type="submit" />
            </div>
          </div>
        )}
      </form>
      {to_be_deleted ? (
        <div className="mt-2">
          <p className="text-center">
            Your account is scheduled for deletion on{" "}
            {calculateThirtyDaysLater(deletion_date as string)}
          </p>
          <Button
            text="Cancel deletion"
            variant="outline"
            onClick={handleRestoreAccount}
          />
        </div>
      ) : (
        <Button
          variant="danger"
          className="mt-6"
          text="Delete account"
          onClick={() => setDeleteUser("verify-identity")}
        />
      )}
    </div>
  );
};

const calculateThirtyDaysLater = (timestamp: string): string => {
  const originalDate = new Date(timestamp);
  const thirtyDaysLater = new Date(
    originalDate.getTime() + 30 * 24 * 60 * 60 * 1000
  );

  // Format the date as a string in English format
  const formattedDate = thirtyDaysLater.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return formattedDate;
};

export default UserSettings;
