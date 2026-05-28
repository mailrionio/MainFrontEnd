import Button from "@/components/Button";
import { useOrganizationContext } from "@/context/OrganizationContext";
import DeleteConfirmation from "@/components/DeleteConfirmation";
import AddMember from "@/pages/Account/Organization/AddMember";
import GeneralModal from "@/components/GeneralModal";
import GenerateImage from "@/components/GenerateImage";
import InputField from "@/components/InputField";
import { IMember, IOrganization } from "@/config";
import { useQueryParams } from "@/helpers";
import { API } from "@/services/axios/axios";
import { ChangeEvent, useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import NoItemFound from "@/components/NoItemFound";
import aws from "./icons/aws.svg";
import google from "./icons/google.svg";
import mailgun from "./icons/mailgun.svg";
import oracle from "./icons/oracle.svg";
import sendgrid from "./icons/sendgrid.svg";
import smtp from "./icons/smtp.svg";
import webhook from "./icons/webhook.svg";
import { useUser } from "@/context/AppProvider";
import {
  useDeleteOrganization,
  useToggleUsersMailDefault,
} from "@/services/organization/use-organization";
import { toast } from "sonner";
import DeleteOrganization from "./DeleteOrganization";

interface OrganizationSettingsProps {
  organization: IOrganization;
}

const OrganizationSettings = ({ organization }: OrganizationSettingsProps) => {
  const {
    user: { email: loginUserEmail },
  } = useUser();
  const navigate = useNavigate();
  const [signImage, setSignImage] = useState<any>(null);
  const [deleteOrg, setDeleteOrg] = useState<string>("null");
  const [loading, setLoading] = useState<string>("null");
  const [verifyPass, setVerifyPass] = useState<string>("");
  const { selectedOrganization, setSelectedOrganization } =
    useOrganizationContext();
  const [makePrimary, setMakePrimary] = useState<{
    newPimaryMember: IMember;
    oldPrimaryMember: IMember;
    toggle: boolean;
  }>({
    newPimaryMember: {} as IMember,
    oldPrimaryMember: {} as IMember,
    toggle: false,
  });

  // services hooks
  const { mutateAsync: deleteOrganization } = useDeleteOrganization();
  const { mutateAsync: toggleUsersMailDefault } = useToggleUsersMailDefault();
  const [queries, setQueries] = useState<{
    addmemberQ: string;
    orgID: string;
    orgName: string;
  }>(
    {} as {
      addmemberQ: string;
      orgID: string;
      orgName: string;
    }
  );
  const addmemberQ = useQueryParams("action");
  const orgID = useQueryParams("orgId");
  const orgName = useQueryParams("selectOrg");
  const isSuperAdmin = !organization.members.some(
    (member) => member.email === loginUserEmail
  );

  useEffect(() => {
    setQueries({ addmemberQ, orgID, orgName } as unknown as any);
  }, []);

  const handleSignImage = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const file = e.target.files[0];

    // Check file size
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size should be less than 2MB.");
      return;
    }

    // Create a promise to wait for the image to load
    const loadImage = (file: File) => {
      return new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject();
        img.src = URL.createObjectURL(file);
      });
    };

    // Load the image and perform validation
    loadImage(file)
      .then((img: HTMLImageElement) => {
        // Check image dimensions
        if (img.width > 512 || img.height > 512) {
          toast.error("Image dimensions should be less than 512x512.");
          return;
        }
        setSignImage(file);
      })
      .catch(() => {
        toast.error("Failed to load the image.");
      });
  };

  const handleVerifyIdentity = async (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading("verify");
    if (verifyPass === "") {
      toast.error("Please enter your password.");
    } else {
      const res = await API.post("/login", {
        email: loginUserEmail,
        password: verifyPass,
      });
      if (res?.status === 200 || res?.status === 201) {
        setDeleteOrg("delete");
        setLoading("null");
      }
    }
  };

  const handleDelOrg = async () => {
    setLoading("deelete");
    try {
      await deleteOrganization(organization?.id as string);
      navigate("/");
      setDeleteOrg("null");
      setLoading("null");
    } catch (e) {
      setLoading("null");
      setDeleteOrg("null");
    }
  };

  const ConfirmNakePrimary = () => {
    return (
      <GeneralModal
        title={"Privileges"}
        width={"450px"}
        height={"250px"}
        handleClose={() => setMakePrimary({ ...makePrimary, toggle: false })}
      >
        <p>
          Are you sure you want to make this member{" "}
          <b>"{makePrimary.newPimaryMember.name}" </b>, the primary member of
          this organization?
        </p>
        <div className="action-btn space-between mt-2">
          <Button
            text="No, cancel"
            className="outline"
            onClick={() => setMakePrimary({ ...makePrimary, toggle: false })}
          />
          <Button
            text="Yes, proceed"
            onClick={async () => {
              try {
                await toggleUsersMailDefault({
                  email: makePrimary.newPimaryMember.email,
                  status: "1",
                });
                setMakePrimary({
                  newPimaryMember: {} as IMember,
                  oldPrimaryMember: {} as IMember,
                  toggle: false,
                });
                toast.success("Member made primary.");
                window.location.reload();
              } catch (e) {
                // noop; error toast handled in hook
              }
            }}
          />
        </div>
      </GeneralModal>
    );
  };

  return (
    <div className="w-full">
      {/* Delete Confirmation */}
      {deleteOrg === "delete" && (
        <DeleteConfirmation
          actionBtnClick={handleDelOrg}
          content="Deleting your organization will permanently delete all your data and cannot be undone."
          handleClose={() => setDeleteOrg("null")}
          isLoading={loading === "delete"}
          title="Delete organization"
          width="500px"
          height="300px"
        />
      )}

      {/* Add Member */}
      {queries.addmemberQ === "add-member" && (
        <AddMember
          orgId={queries.orgID as string}
          orgHost={queries.orgName as string}
          handleClose={() => {
            setQueries({ ...queries, addmemberQ: "null" });
            navigate(-1);
          }}
        />
      )}

      {/* Verify Identity Modal */}
      {deleteOrg === "verify-identity" && (
        <DeleteOrganization
          loading={loading}
          email={loginUserEmail}
          verifyPass={verifyPass}
          handleClose={() => setDeleteOrg("null")}
          handleSubmit={handleVerifyIdentity}
          handleChange={(e: ChangeEvent<HTMLInputElement>) =>
            setVerifyPass(e.target.value)
          }
        />
      )}

      {/* Make Primary Modal */}
      {makePrimary.toggle && <ConfirmNakePrimary />}

      {/* Team Members Section */}
      <div className="mt-8 h-[50vh] overflow-auto" id="#members25f">
        <h3 className="text-lg font-semibold text-primary border-b  border-gray-200 dark:border-gray-700 mb-2">
          Team Members
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Here is the list of members added to this organization. You can set a
          member as primary or delete them from the organization.
        </p>

        <div className="overflow-auto p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
          {organization?.members?.length > 0 ? (
            organization.members.map((user) => {
              const { id, name, email } = user;
              return (
                <div
                  key={id}
                  className="flex justify-between items-center border-b border-gray-200 dark:border-gray-600! pb-4 mb-4 last:mb-0 flex-wrap sm:flex-nowrap"
                >
                  <div className="flex items-center gap-3">
                    <div className="shrink-0">
                      <GenerateImage
                        name={name}
                        bgColor={`#${Math.floor(
                          Math.random() * 16777215
                        ).toString(16)}`}
                        color={`#${Math.floor(
                          Math.random() * 16777215
                        ).toString(16)}`}
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 dark:text-gray-100">
                        {name}
                      </h4>
                      <p className="text-gray-500 dark:text-gray-400">
                        {email}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Primary member: {user?.default === "1" ? "Yes" : "No"}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-1">
                    {isSuperAdmin && user.default !== "1" && (
                      <Button
                        size="small"
                        text="Make primary"
                        onClick={() =>
                          setMakePrimary({
                            newPimaryMember: user,
                            oldPrimaryMember: organization.members.find(
                              (member) => member.default === "1"
                            ) as IMember,
                            toggle: true,
                          })
                        }
                      />
                    )}
                    {user.email === loginUserEmail ||
                      (isSuperAdmin && (
                        <Button
                          size="small"
                          text="Compose Mail"
                          onClick={() => {
                            setSelectedOrganization({
                              ...selectedOrganization,
                              primaryMember: user,
                            });
                            navigate(
                              `/organization/${organization.organization}/compose-new-mail?admin=true`
                            );
                          }}
                        />
                      ))}
                  </div>
                </div>
              );
            })
          ) : (
            <NoItemFound content="No member found" />
          )}
        </div>
      </div>

      {/* Organization Domain */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-primary border-b border-gray-200 dark:border-gray-700 mb-3">
          Organization Domain
        </h3>
        <div className="flex flex-col sm:w-1/2">
          <label className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
            Domain
          </label>
          <div className="border border-gray-200 dark:border-gray-700 rounded-md px-4 py-2 bg-white dark:bg-gray-800">
            <p className="text-gray-800 dark:text-gray-200">
              {organization?.hostname}
            </p>
          </div>
        </div>
      </div>

      {/* Integrations */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-primary border-b border-gray-200 dark:border-gray-700 mb-3">
          Integrations
        </h3>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between sm:w-[500px] gap-3">
          <select className="border border-gray-200 dark:border-gray-700 rounded-md px-4 py-2 w-full sm:w-[300px] bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 outline-none">
            <option>Slack</option>
            <option>Slack</option>
            <option>Slack</option>
          </select>
          <Button
            type="submit"
            className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300"
            text="Set as default"
          />
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: "SMTP", logo: smtp, link: "smtp" },
            { name: "Webhook", logo: webhook, link: "webhook" },
            { name: "AWS", logo: aws, link: "aws" },
            { name: "Mailgun", logo: mailgun, link: "mailgun" },
            { name: "Sendgrid", logo: sendgrid, link: "sendgrid" },
            {
              name: "Google Analytics",
              logo: google,
              link: "google-analytics",
            },
            { name: "Oracle", logo: oracle, link: "oracle" },
          ].map((item, index) => (
            <Link
              to={`/account-settings/integration/${item.link}`}
              key={index}
              className="flex items-center justify-between border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-lg px-4 py-3 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-2">
                <img
                  src={item.logo}
                  alt={item.name}
                  className="w-10 h-10 rounded-full"
                />
                <p className="font-medium text-gray-700 dark:text-gray-300">
                  {item.name}
                </p>
              </div>
              <FaPlus className="text-gray-500 dark:text-gray-400" />
            </Link>
          ))}
        </div>
      </div>

      {/* Mail Signature */}
      <div className="mt-8 w-full sm:w-3/5">
        <h3 className="text-lg font-semibold text-primary border-b border-gray-200 dark:border-gray-700 mb-3">
          Mail Signature
        </h3>

        <div className="flex flex-col sm:flex-row gap-6">
          {/* Banner */}
          <div className="flex flex-col gap-2">
            <label className="text-gray-600 dark:text-gray-300">
              Signature banner
            </label>
            <div className="flex flex-col items-center justify-center border border-gray-300 dark:border-gray-600 rounded-md p-3 h-24 w-fit">
              {signImage ? (
                <img
                  src={URL.createObjectURL(signImage)}
                  alt="Signature"
                  className="w-full h-full object-cover rounded-md"
                />
              ) : (
                <>
                  <input
                    type="file"
                    id="signID"
                    hidden
                    onChange={handleSignImage}
                  />
                  <label htmlFor="signID" className="cursor-pointer">
                    <FaPlus className="text-gray-500 dark:text-gray-400" />
                  </label>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    512px by 512px
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="w-full sm:w-3/5">
            <InputField
              label="Signature"
              placeholder=""
              handleChange={() => { }}
              name="signature"
              value=""
              required={false}
            />
          </div>
        </div>
      </div>

      {/* Delete Org */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-primary border-b border-gray-200 dark:border-gray-700 mb-3">
          Delete Organization
        </h3>
        <Button
          text="Delete Organization"
          variant="danger"
          onClick={() => setDeleteOrg("verify-identity")}
          disabled={organization?.organization === "Mailrion"}
        />
      </div>
    </div>
  );
};

export default OrganizationSettings;
