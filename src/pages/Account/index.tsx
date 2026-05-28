import { useGetAllOrganizations } from "@/services/organization/use-organization";
import usePageMetadata from "@/components/UsePageMetadata";
import verified from "@/assets/verified.svg";
import ButtonSpinner from "@/components/ButtonSpiner";
import GeneralModal from "@/components/GeneralModal";
import GenerateImage from "@/components/GenerateImage";
import ToolTip from "@/components/ToolTip";
import { IMember, IOrganization } from "@/config";
import { formatDateAndTime } from "@/helpers";
import { useEffect, useState } from "react";
import { FaCopy, FaPlus } from "react-icons/fa";
import UserInfo from "@/components/UserInfo";
import OrganizationSettings from "./Organization";
import { useUser } from "@/context/AppProvider";
import { Link } from "react-router-dom";
import UserSettings from "./User";
import { toast } from "sonner";

const Account = () => {
  usePageMetadata({
    title: "Account Settings",
    description: "Manage your account settings",
  });

  const {
    user: { email, name },
  } = useUser();
  const searchParams = new URLSearchParams(window.location.search);
  const tabQuery = searchParams.get("tab");
  const selectOrgQuery = searchParams.get("selectOrg");

  const [selected, setSelected] = useState(tabQuery || "Me");
  const [organizations, setOrganizations] = useState<IOrganization[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedOrg, setSelectedOrg] = useState<IOrganization>({} as IOrganization);
  const [showOrgModal, setShowOrgModal] = useState<boolean>(false);

  const convertResponseToOrganization = (data: any[]): IOrganization[] => {
    return data.map((item) => {
      const members: IMember[] = item.attributes.members.map((member: any) => ({
        id: member.id,
        name: member.attributes.name,
        email: member.attributes.email,
        default: member.attributes.default,
      }));
      return {
        id: item.id,
        organization: item.attributes.organization,
        hostname: item.attributes.hostname,
        default: item.attributes.default,
        logo: item.attributes.logo,
        created_date: item.attributes.created_date,
        verified_date: item.attributes.verified_date,
        members,
      };
    });
  };

  const { data: orgsData, isLoading } = useGetAllOrganizations();

  useEffect(() => {
    setLoading(isLoading);
    if (orgsData?.accounts) {
      const organizationData = convertResponseToOrganization(orgsData.accounts as any);
      setOrganizations(organizationData);
    }
  }, [orgsData, isLoading]);

  useEffect(() => {
    const org = organizations.find((org) => org.hostname === selectOrgQuery);
    setSelectedOrg(org || ({} as IOrganization));
  }, [organizations, selectOrgQuery]);

  const copyLoginLink = () => {
    const link = `${window.location.origin}/${selectedOrg?.hostname}/login`;
    navigator.clipboard.writeText(link);
    toast.success("Link copied successfully");
  };

  const SelectOrg = () => (
    <GeneralModal
      title="Select organization"
      subTitle="Please choose the organization you want to manage"
      width="w-[90%]"
      height="500px"
      handleClose={() => {
        setSelectedOrg({} as IOrganization);
        setSelected("Me");
        setShowOrgModal(false);
      }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
        {loading ? (
          <div className="col-span-full flex justify-center">
            <ButtonSpinner />
          </div>
        ) : (
          organizations.map((org) => {
            const { hostname, logo, organization, verified_date, created_date, members } = org;
            return (
              <div
                key={org.id}
                className="bg-white dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-700 p-4 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => {
                  setSelectedOrg(org);
                  setShowOrgModal(false);
                }}
              >
                {/* Header */}
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-300 dark:border-gray-600">
                    <img src={logo} alt={organization} className="w-full h-full object-cover" />
                  </div>
                  <div className="ml-3 flex-1">
                    <div className="flex items-center">
                      <p className="text-base font-medium text-gray-900 dark:text-white">{organization}</p>
                      {verified_date && (
                        <img src={verified} alt="Verified" className="ml-1 w-4 h-4" />
                      )}
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{hostname}</span>
                  </div>
                </div>

                {/* Members */}
                <div className="flex items-center mb-3 -space-x-2">
                  {members.slice(0, 3).map((member) => (
                    <GenerateImage
                      key={member.id}
                      name={member.name}
                      bgColorList={["#205e58", "#F2994A", "#037fff"]}
                      className="w-8 h-8"
                    />
                  ))}
                  {members.length > 3 && (
                    <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 border-2 border-white dark:border-gray-800 flex items-center justify-center text-xs font-medium text-gray-700 dark:text-gray-300">
                      <FaPlus className="w-3 h-3" /> {members.length - 3}
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-200 dark:border-gray-700">
                  <p>
                    Created on <span className="font-medium">{formatDateAndTime(created_date)?.date}</span>
                  </p>
                  <p>{formatDateAndTime(created_date)?.time}</p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </GeneralModal>
  );

  return (
    <div className="h-[calc(100dvh-80px)] mt-20 px-4 sm:px-6 lg:px-8 py-8 overflow-auto bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {showOrgModal && <SelectOrg />}

        {/* Header: User + Plan */}
        <div className="bg-white dark:bg-gray-700 rounded-lg p-4 md:p-6 border border-gray-300 dark:border-gray-700 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 flex-1">
            <Link
              to="/organizations"
              className="flex items-center text-primary hover:text-primary-dark transition-colors"
            >
              <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mr-1">
                <path d="M7 13L1 6.93015L6.86175 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-sm font-medium">Back</span>
            </Link>

            <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
              <UserInfo
                image={selectedOrg.id ? selectedOrg.logo : ""}
                name={selectedOrg.organization || name}
                email={selectedOrg.id ? selectedOrg.hostname : email}
              />
              {selectedOrg.id && (
                <ToolTip
                  content="This is the link you can share with your team members to join your organization."
                  position="right"
                  handleClick={copyLoginLink}
                >
                  <button className="mt-1 text-primary hover:text-primary-dark transition-colors">
                    <FaCopy className="w-4 h-4" />
                  </button>
                </ToolTip>
              )}
            </div>
          </div>

          <div className="bg-primary text-white rounded-lg p-4 w-full md:w-52 flex flex-col items-center justify-center">
            <h3 className="text-lg font-medium">Plan</h3>
            <p className="text-sm">Free</p>
            <button className="mt-2 px-4 py-1.5 bg-white text-gray-900 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors">
              Plans
            </button>
          </div>
        </div>

        {/* Tabs: Me / Organization */}
        <div className="bg-white dark:bg-gray-700 rounded-lg p-4 md:p-6 border border-gray-300 dark:border-gray-700">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Account Settings</h3>
            <div className="flex bg-gray-100 dark:bg-gray-700 dark:border dark:border-gray-400 rounded-md p-1">
              {["Me", "Organization"].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setSelected(item);
                    if (item === "Organization") {
                      setShowOrgModal(true);
                    } else {
                      setSelectedOrg({} as IOrganization);
                      setShowOrgModal(false);
                    }
                  }}
                  className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                    selected === item
                      ? "bg-white dark:bg-gray-800 text-primary shadow-sm"
                      : "text-gray-600 dark:text-gray-400"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="mt-4">
            {selected === "Me" ? (
              <UserSettings />
            ) : selected === "Organization" && selectedOrg.id ? (
              <OrganizationSettings organization={selectedOrg} />
            ) : (
              <UserSettings />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;