import { useCallback, useEffect, useMemo, useState, memo, useRef } from "react";
import SkeletonOrganizations from "@/components/SkeletonLoaders/SkeletonOrganization";
import { Organization } from "@/services/organization/organization-interfaces";
import SkeletonTable from "@/components/SkeletonLoaders/SkeletonTable";
import { useOrganizationContext } from "@/context/OrganizationContext";
import { FaPlus, FaThList } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import verified from "@/assets/verified.svg";
import GenerateImage from "@/components/GenerateImage";
import ToolTip from "@/components/ToolTip";
import HeadingEffect from "@/components/TransitionEffects/Heading";
import { useUtil } from "@/context/UtilProvider";
import usePageMetadata from "@/components/UsePageMetadata";
import { formatDateAndTime, getTimeOfDay } from "@/helpers";
import {
  useGetAllOrganizations,
  useToggleOrganizationStatus,
} from "@/services/organization/use-organization";
import AddMember from "../Account/Organization/AddMember";
import CreateNewOrganization from "./CreateOrganization";
import VerifyOrganization from "./VerifyOrganization";
import { SlOptionsVertical } from "react-icons/sl";
import { useUser } from "@/context/AppProvider";
import newIcon from "./imgs/newIcon.svg";
import { toast } from "sonner";
import React from "react";
import { IoGridOutline } from "react-icons/io5";
import Button from "@/components/Button";
import { cn } from "@/helpers/utils";
import { HiOutlineEye } from "react-icons/hi";
import NoItemFound from "@/components/NoItemFound";

// Organization Table Component
const OrganizationTable = ({
  index,
  org,
  onView,
  onMoreOptions,
  activeOrgId,
  selectedOrgName,
  selectedOrgHost,
  navigate,
  setOpenAddMember,
  setSelectedOrgId,
  setSelectedOrgName,
  setToggleVerifyModal,
  menuRef,
  closeMenu,
}: {
  index: number;
  org: Organization;
  onView: (orgId: string, orgName: string) => void;
  onMoreOptions: (orgId: string, orgName: string, orgHost: string) => void;
  activeOrgId: string;
  selectedOrgName: string;
  selectedOrgHost: string;
  navigate: (path: string) => void;
  setOpenAddMember: (open: boolean) => void;
  setSelectedOrgId: (id: string) => void;
  setSelectedOrgName: (name: string) => void;
  setToggleVerifyModal: (open: boolean) => void;
  menuRef: React.RefObject<HTMLDivElement>;
  closeMenu: () => void;
}) => {
  const { hostname, logo, organization, verified_date, created_date, members } =
    org.attributes;
  const isActive = org.id === +activeOrgId;

  return (
    <tr
      className={cn(
        "hover:bg-gray-200 dark:hover:bg-gray-900/95 rounded-sm",
        index % 2 === 0 && "bg-gray-300 dark:bg-gray-700"
      )}
    >
      <td className="p-3 text-sm">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt=""
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <div className="flex items-center gap-1">
              <span className="font-medium text-gray-800 dark:text-gray-100">
                {organization}
              </span>
              {verified_date && (
                <img src={verified} alt="" className="w-4 h-4" />
              )}
            </div>
            <span className="text-xs text-gray-500">{hostname}</span>
          </div>
        </div>
      </td>
      <td className="p-3 text-sm text-gray-700 dark:text-gray-300">
        {members.length} {members.length === 1 ? "member" : "members"}
      </td>
      <td className="p-3 text-sm text-gray-700 dark:text-gray-300">
        {formatDateAndTime(created_date)?.date}
      </td>
      <td className="p-3 text-sm relative">
        <div className="flex gap-2">
          <button
            onClick={() => onView(`${org.id}`, organization)}
            className="flex items-center cursor-pointer gap-1 px-3 py-1 rounded-xl text-xs font-medium border border-green-500 hover:text-white text-green-500 hover:bg-green-600 transition-colors"
          >
            <HiOutlineEye /> <span>View</span>
          </button>
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onMoreOptions(`${org.id}`, organization, hostname);
              }}
              className="flex items-center cursor-pointer gap-1 px-3 py-1 rounded-xl text-xs font-medium text-gray-500 hover:text-gray-600 transition-colors"
            >
              <SlOptionsVertical className="w-4 h-4" />
            </button>
            {isActive && (
              <div
                key={`menu-${activeOrgId}`}
                ref={menuRef}
                className="absolute z-100 top-full right-0 mt-2 w-fit min-w-[180px] text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl shadow-lg"
                style={{
                  pointerEvents: "auto",
                  transform: "translateZ(0)",
                  willChange: "transform",
                  contain: "layout style paint",
                }}
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                onMouseUp={(e) => e.stopPropagation()}
              >
                <div
                  className="px-3 py-2 border-b border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-700 dark:hover:text-gray-200 cursor-pointer transition-colors duration-150"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(
                      `/account-settings?tab=Organization&selectOrg=${selectedOrgHost}&orgId=${activeOrgId}#members25f`
                    );
                    setSelectedOrgId(activeOrgId as string);
                    setSelectedOrgName(selectedOrgName);
                    closeMenu();
                  }}
                >
                  View team members
                </div>
                <div
                  className="px-3 py-2 border-b border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-700 dark:hover:text-gray-200 cursor-pointer transition-colors duration-150"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenAddMember(true);
                    setSelectedOrgId(activeOrgId as string);
                    setSelectedOrgName(selectedOrgName);
                    closeMenu();
                  }}
                >
                  Add team member
                </div>
                {selectedOrgName !== "Mailrion" && (
                  <>
                    <div
                      className="px-3 py-2 border-b border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-700 dark:hover:text-gray-200 cursor-pointer transition-colors duration-150"
                      onClick={(e) => {
                        e.stopPropagation();
                        setToggleVerifyModal(true);
                        closeMenu();
                      }}
                    >
                      Verify domain
                    </div>
                    <div
                      className="px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-700 dark:hover:text-gray-200 cursor-pointer transition-colors duration-150"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(
                          `/account-settings?tab=Organization&selectOrg=${selectedOrgHost}#25Cpz5`
                        );
                        setSelectedOrgId(activeOrgId as string);
                        setSelectedOrgName(selectedOrgName);
                        closeMenu();
                      }}
                    >
                      Delete organization
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </td>
    </tr>
  );
};

const OrganizationTableMemoized = memo(OrganizationTable);

const Organizations = () => {
  const [openModal, setOpenModal] = useState<boolean>(false);
  const { searchQuery, setPageSearch, setGlobalLoader } = useUtil();
  const [toggleVerifyModal, setToggleVerifyModal] = useState<boolean>(false);
  const [activeOrgId, setActiveOrgId] = useState<string>("");
  const [openAddMember, setOpenAddMember] = useState(false);
  const [selectedOrgId, setSelectedOrgId] = useState("");
  const [selectedOrgName, setSelectedOrgName] = useState("");
  const [selectedOrgHost, setSelectedOrgHost] = useState<string>("");
  const [organizations, setOrganizations] = useState<Array<Organization>>([]);
  const menuRef = useRef<HTMLDivElement>(null);
  const { setSelectedOrganization } = useOrganizationContext();
  const { data, isLoading } = useGetAllOrganizations();
  const toggleOrganizationStatus = useToggleOrganizationStatus();
  const [cardView, setCardView] = useState<boolean>(() => {
    const saved = localStorage.getItem("cardView");
    return saved !== null ? JSON.parse(saved) : true;
  });
  const navigate = useNavigate();
  const timeOfDay = getTimeOfDay();
  const { user } = useUser();

  usePageMetadata({
    title: "Organizations",
    description: "Create and manage your organizations here",
  });

  useEffect(() => {
    setPageSearch({ content: "Organizations", show: true });
  }, [setPageSearch]);

  useEffect(() => {
    localStorage.setItem("cardView", JSON.stringify(cardView));
  }, [cardView]);

  // Handle click outside menu for table view (no backdrop needed)
  useEffect(() => {
    if (!cardView && activeOrgId !== "") {
      const handleClickOutside = (event: MouseEvent) => {
        const target = event.target as HTMLElement;
        // Don't close if clicking on a button (the toggle button)
        if (target.closest("button")) {
          return;
        }
        if (menuRef.current && !menuRef.current.contains(target)) {
          setActiveOrgId("");
        }
      };

      // Add listener after a short delay to avoid immediate closure on button click
      const timeoutId = setTimeout(() => {
        document.addEventListener("click", handleClickOutside);
      }, 100);

      return () => {
        clearTimeout(timeoutId);
        document.removeEventListener("click", handleClickOutside);
      };
    }
  }, [activeOrgId, cardView]);

  // Memoized callbacks to prevent unnecessary re-renders
  const toggleModal = useCallback(() => {
    setOpenModal((prev) => !prev);
  }, []);

  const toggleMoreOptions = useCallback(
    (orgId: string, orgName: string, orgHost: string) => {
      setActiveOrgId((prevId) => (prevId === orgId ? "" : orgId));
      setSelectedOrgName(orgName);
      setSelectedOrgHost(orgHost);
    },
    []
  );

  const closeMenu = useCallback(() => {
    setActiveOrgId("");
  }, []);

  const setDefaultOrg = useCallback(
    (id: string, orgName: string) => {
      setGlobalLoader({ loading: true, message: `Switching to ${orgName}` });
      const clickedOrg = organizations.find((org) => org.id === +id);
      if (
        !clickedOrg?.attributes.members.some(
          (member) => member.attributes.default === "1"
        )
      ) {
        setGlobalLoader({ loading: false });
        toast.info(
          "Holdup, seems like you haven't added any primary member to this organization yet. Add a primary member or go to settings to make a member primary."
        );
        return;
      } else {
        const isAlreadyDefault = organizations.some(
          (org) => org.id === +id && org.attributes.default === 1
        );
        const memberAlreadyPrimary = clickedOrg?.attributes.members.find(
          (member) => member.attributes.default === "1"
        );
        localStorage.setItem(
          "selectedOrganization",
          JSON.stringify({
            id,
            default: 1,
            primaryMember: {
              id: memberAlreadyPrimary?.id as string,
              default: memberAlreadyPrimary?.attributes.default as string,
              email: memberAlreadyPrimary?.attributes.email as string,
              name: memberAlreadyPrimary?.attributes.name as string,
            },
          })
        );

        setSelectedOrganization({
          id,
          default: 1,
          primaryMember: {
            id: memberAlreadyPrimary?.id as string,
            default: memberAlreadyPrimary?.attributes.default as string,
            email: memberAlreadyPrimary?.attributes.email as string,
            name: memberAlreadyPrimary?.attributes.name as string,
          },
        });

        if (isAlreadyDefault) {
          setGlobalLoader({ loading: false });
          navigate(`/organization/${orgName}/inbox`);
          return;
        } else {
          const previousDefaultOrg = organizations.find(
            (org) => org.attributes.default === 1
          );
          const data = {
            account: id,
            status: "1",
          };
          toggleOrganizationStatus.mutate(data, {
            onSuccess: () => {
              if (previousDefaultOrg) {
                const prevDefaultData = {
                  account: `${previousDefaultOrg.id}`,
                  status: "0",
                };

                toggleOrganizationStatus.mutate(prevDefaultData, {
                  onSuccess: () => {
                    setGlobalLoader({ loading: false });
                    navigate(`/organization/${orgName}/inbox`);
                  },
                  onError: () => {
                    toast.error(
                      "Error switching to your organization, try again later."
                    );
                  },
                });
              } else {
                setGlobalLoader({ loading: false });
                navigate(`/organization/${orgName}/inbox`);
              }
            },
            onError: () => {
              toast.error(
                "Error switching to your organization, try again later."
              );
            },
          });
        }
      }
    },
    [
      organizations,
      setGlobalLoader,
      setSelectedOrganization,
      navigate,
      toggleOrganizationStatus,
    ]
  );

  // Memoized organizations data processing
  const processedOrganizations = useMemo(() => {
    if (!data) return [];

    if (Array.isArray(data)) {
      return data;
    } else if (data.accounts && Array.isArray(data.accounts)) {
      return data.accounts;
    }

    return [];
  }, [data]);

  // Update organizations state when processed data changes
  useEffect(() => {
    setOrganizations(processedOrganizations);
  }, [processedOrganizations]);

  // Memoized filtered organizations for search
  const filteredOrganizations = useMemo(() => {
    if (!searchQuery.trim()) return organizations;

    return organizations.filter((org) =>
      org.attributes.organization
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase())
    );
  }, [organizations, searchQuery]);

  // Memoized organization count
  const organizationCount = useMemo(() => {
    return organizations.length;
  }, [organizations.length]);

  return (
    <div className="h-[calc(100dvh-80px)] mt-20 px-4 sm:px-6 lg:px-8 py-8 overflow-auto bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      {/* Only show backdrop for card view - table view uses click-outside listener */}
      {activeOrgId !== "" && cardView && (
        <div
          className="fixed inset-0 z-40"
          onClick={(e) => {
            // Only close if clicking directly on the backdrop
            if (e.target === e.currentTarget) {
              // Double check: make sure the click is not inside the menu
              if (
                menuRef.current &&
                !menuRef.current.contains(e.target as Node)
              ) {
                setActiveOrgId("");
              }
            }
          }}
        />
      )}
      {openModal && <CreateNewOrganization handleclose={toggleModal} />}
      {openAddMember && (
        <AddMember
          orgId={selectedOrgId}
          orgHost={selectedOrgHost}
          handleClose={() => setOpenAddMember(false)}
        />
      )}
      {toggleVerifyModal && (
        <VerifyOrganization
          orgID={activeOrgId as string}
          handleclose={() => setToggleVerifyModal(false)}
          domain={selectedOrgHost}
        />
      )}

      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center flex-wrap gap-2">
          {/* Title */}
          <div className="text-gray-500 dark:text-gray-400">
            <div className="leading-snug tracking-wide">
              Good {timeOfDay} 👋
              <HeadingEffect>
                <h1 className="text-3xl font-medium text-gray-800 dark:text-gray-100 inline">
                  {user.name}
                </h1>
              </HeadingEffect>
            </div>
          </div>

          {/* Navigation Section */}
          <div>
            <div className="flex items-center gap-2 bg-primary/10 dark:bg-gray-900 p-1.5 rounded-2xl">
              <button
                onClick={() => navigate("/pages")}
                className="text-sm sm:text-base px-6 py-3 font-medium cursor-pointer text-gray-500 transition-colors duration-200 rounded-2xl hover:bg-primary/15 dark:hover:bg-gray-800"
              >
                Landing Pages
              </button>
              <button
                onClick={() => navigate("/organizations")}
                className="text-sm sm:text-base px-6 py-3 font-medium cursor-pointer text-gray-50 dark:text-gray-200 transition-colors duration-200 rounded-2xl bg-primary dark:bg-gray-700"
              >
                Organizations
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mt-4 py-3 flex-wrap gap-4">
          <div>
            <span className="flex items-center">
              <h2 className="text-2xl font-semibold mr-2">Organizations</h2>
              {organizationCount > 0 && (
                <span className="flex w-6 h-6 items-center justify-center rounded-full bg-primary text-white dark:text-gray-900 text-xs font-semibold">
                  {organizationCount}
                </span>
              )}
            </span>
            <p className="text-base text-gray-600 dark:text-gray-300 mt-2">
              Create and manage your organizations here
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              plusIcon
              size="small"
              text={"Create organization"}
              onClick={toggleModal}
            />

            <span className="text-gray-600 dark:text-gray-300">
              {cardView ? (
                <IoGridOutline
                  fontSize={24}
                  className="cursor-pointer hover:text-primary transition-colors"
                  onClick={() => setCardView((prev) => !prev)}
                />
              ) : (
                <FaThList
                  fontSize={24}
                  className="cursor-pointer hover:text-primary transition-colors"
                  onClick={() => setCardView((prev) => !prev)}
                />
              )}
            </span>
          </div>
        </div>

        {/* Table View */}
        {!cardView ? (
          isLoading ? (
            <div className="mt-6">
              <SkeletonTable rows={6} columns={4} />
            </div>
          ) : (
            <div className="overflow-x-auto md:overflow-x-visible rounded-lg">
              {filteredOrganizations.length > 0 && !isLoading ? (
                <table className="w-full border-collapse shadow-sm mt-6">
                  <thead className="bg-gray-100 dark:bg-gray-800">
                    <tr>
                      <th className="p-3 text-left font-semibold text-gray-700 dark:text-gray-200">
                        Organization
                      </th>
                      <th className="p-3 text-left font-semibold text-gray-700 dark:text-gray-200">
                        Members
                      </th>
                      <th className="p-3 text-left font-semibold text-gray-700 dark:text-gray-200">
                        Created Date
                      </th>
                      <th className="p-3 text-left font-semibold text-gray-700 dark:text-gray-200">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrganizations.map((org, index) => (
                      <OrganizationTableMemoized
                        key={org.id}
                        index={index}
                        org={org}
                        onView={(orgId, orgName) =>
                          setDefaultOrg(orgId, orgName)
                        }
                        onMoreOptions={(orgId, orgName, orgHost) =>
                          toggleMoreOptions(orgId, orgName, orgHost)
                        }
                        activeOrgId={activeOrgId}
                        selectedOrgName={selectedOrgName}
                        selectedOrgHost={selectedOrgHost}
                        navigate={navigate}
                        setOpenAddMember={setOpenAddMember}
                        setSelectedOrgId={setSelectedOrgId}
                        setSelectedOrgName={setSelectedOrgName}
                        setToggleVerifyModal={setToggleVerifyModal}
                        menuRef={menuRef}
                        closeMenu={closeMenu}
                      />
                    ))}
                  </tbody>
                </table>
              ) : (
                <NoItemFound content="No Organization found" />
              )}
            </div>
          )
        ) : /* Card View */
        isLoading ? (
          <SkeletonOrganizations />
        ) : (
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-2">
            {/* Add New Organization */}
            {filteredOrganizations.length > 0 && (
              <div className="flex flex-col justify-center items-center p-4 w-full border border-gray-300 dark:border-gray-400 rounded-md transition">
                <div className="flex justify-center items-center h-20 w-full border-b border-gray-300 dark:border-gray-400">
                  <img src={newIcon} alt="" className="w-16 h-16 dark:invert" />
                </div>
                <div className="flex justify-center items-center mt-4">
                  <Button
                    plusIcon
                    type="button"
                    size="small"
                    variant="outline"
                    text="New Organization"
                    onClick={toggleModal}
                    className="text-gray-400! border-gray-400! hover:border-primary! hover:text-primary!"
                  />
                </div>
              </div>
            )}

            {filteredOrganizations.length > 0 ? (
              filteredOrganizations.map((org, index) => {
                const {
                  hostname,
                  logo,
                  organization,
                  verified_date,
                  created_date,
                  members,
                } = org.attributes;
                const isActive = org.id === +activeOrgId;

                return (
                  <div key={org.id} className="flex flex-col justify-between">
                    <ToolTip
                      content="Click the organization name to access all features"
                      position="top"
                    >
                      <div
                        className={`relative w-full bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl p-2 shadow-sm transition-all duration-300 ${
                          !isActive
                            ? "hover:-translate-y-1 hover:shadow-md"
                            : ""
                        }`}
                      >
                        {isActive && (
                          <div
                            key={`menu-${activeOrgId}`}
                            ref={menuRef}
                            className="absolute z-100 top-2 right-10 w-fit mx-auto text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl shadow-sm overflow-hidden"
                            style={{
                              pointerEvents: "auto",
                              transform: "translateZ(0)",
                              willChange: "transform",
                              contain: "layout style paint",
                            }}
                            onClick={(e) => e.stopPropagation()}
                            onMouseDown={(e) => e.stopPropagation()}
                            onMouseUp={(e) => e.stopPropagation()}
                          >
                            <div
                              className="px-2 py-1 border-b border-gray-200 hover:bg-gray-200 hover:text-gray-500 dark:hover:bg-gray-400 dark:hover:text-gray-800 cursor-pointer transition-colors duration-150"
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(
                                  `/account-settings?tab=Organization&selectOrg=${selectedOrgHost}&orgId=${activeOrgId}#members25f`
                                );
                                setSelectedOrgId(activeOrgId as string);
                                setSelectedOrgName(selectedOrgName);
                              }}
                            >
                              View team members
                            </div>
                            <div
                              className="px-2 py-1 border-b border-gray-200 hover:bg-gray-200 hover:text-gray-500 dark:hover:bg-gray-400 dark:hover:text-gray-800 cursor-pointer transition-colors duration-150"
                              onClick={(e) => {
                                e.stopPropagation();
                                setOpenAddMember(true);
                                setSelectedOrgId(activeOrgId as string);
                                setSelectedOrgName(selectedOrgName);
                              }}
                            >
                              Add team member
                            </div>
                            {selectedOrgName !== "Mailrion" && (
                              <div
                                className="px-2 py-1 border-b border-gray-200 hover:bg-gray-200 hover:text-gray-500 dark:hover:bg-gray-400 dark:hover:text-gray-800 cursor-pointer transition-colors duration-150"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setToggleVerifyModal(true);
                                }}
                              >
                                Verify domain
                              </div>
                            )}
                            {selectedOrgName !== "Mailrion" && (
                              <div
                                className="px-2 py-1 hover:bg-gray-200 hover:text-gray-500 dark:hover:bg-gray-400 dark:hover:text-gray-800 cursor-pointer transition-colors duration-150"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigate(
                                    `/account-settings?tab=Organization&selectOrg=${selectedOrgHost}#25Cpz5`
                                  );
                                  setSelectedOrgId(activeOrgId as string);
                                  setSelectedOrgName(selectedOrgName);
                                }}
                              >
                                Delete organization
                              </div>
                            )}
                          </div>
                        )}
                        <div className="flex items-center justify-between p-2 border-b border-gray-300 dark:border-gray-700">
                          <div className="flex items-center">
                            <img
                              src={logo}
                              alt="logo"
                              className="w-10 h-10 rounded-full object-cover mr-3"
                            />
                            <div
                              onClick={() =>
                                setDefaultOrg(`${org.id}`, organization)
                              }
                              className="cursor-pointer"
                            >
                              <div className="flex items-center">
                                <p className="font-medium text-gray-800 dark:text-gray-100">
                                  {organization}
                                </p>
                                {verified_date && (
                                  <img
                                    src={verified}
                                    alt=""
                                    className="ml-1 w-4 h-4"
                                  />
                                )}
                              </div>
                              <span className="text-sm text-gray-500">
                                {hostname}
                              </span>
                            </div>
                          </div>
                          <ToolTip
                            content="More options"
                            position="top"
                            handleClick={() =>
                              toggleMoreOptions(
                                `${org.id}`,
                                organization,
                                hostname
                              )
                            }
                          >
                            <SlOptionsVertical className="w-5 h-5 cursor-pointer" />
                          </ToolTip>
                        </div>

                        <div className="flex items-center p-4 space-x-[-10px]">
                          <ToolTip
                            content="Add team member"
                            position="top"
                            handleClick={() => setOpenAddMember(true)}
                          >
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 cursor-pointer">
                              <FaPlus className="text-primary" />
                            </div>
                          </ToolTip>
                          {members.slice(0, 3).map((m) => (
                            <GenerateImage
                              key={m.id}
                              name={m.attributes.name}
                              bgColorList={["#205e58", "#F2994A", "#037fff"]}
                            />
                          ))}
                          {members.length > 3 && (
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-200">
                              <FaPlus className="text-xs mr-1" />
                              {members.length - 3}
                            </div>
                          )}
                        </div>

                        <div className="border-t border-gray-300 dark:border-gray-700 p-3 text-xs text-gray-500 dark:text-gray-400 flex justify-between gap-1">
                          <p>
                            Created on{" "}
                            <span className="text-gray-800 dark:text-gray-200 font-medium">
                              {formatDateAndTime(created_date)?.date}
                            </span>
                          </p>
                          <p>{formatDateAndTime(created_date)?.time}</p>
                        </div>
                      </div>
                    </ToolTip>
                  </div>
                );
              })
            ) : (
              <div className="absolute -top-2 left-0 max-w-7xl w-full mx-auto">
                <NoItemFound content="No Organization found" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(Organizations);
