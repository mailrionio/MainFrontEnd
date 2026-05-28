import React, { createContext, useContext, useState, ReactNode } from "react";
import { IMember, IOrganization } from "@/config";

interface OrganizationContextType {
  organization: IOrganization;
  setOrganization: React.Dispatch<React.SetStateAction<IOrganization>>;
  selectedOrganization: {
    id: string;
    default: number;
    primaryMember: IMember;
  };
  
  setSelectedOrganization: React.Dispatch<
    React.SetStateAction<{
      id: string;
      default: number;
      primaryMember: IMember;
    }>
  >;
  members: IMember[];
  setMembers: React.Dispatch<React.SetStateAction<IMember[]>>;
}

const initialOrganization: IOrganization = {
  id: "",
  organization: "",
  default: 0,
  hostname: "",
  logo: "",
  verified_date: "",
  created_date: "",
  members: [],
};

const initialSelectedOrganization = JSON.parse(
  localStorage.getItem("selectedOrganization") as string
) || {
  id: "",
  default: 0,
  primaryMember: {} as IMember,
};

const OrganizationContext = createContext<OrganizationContextType | undefined>(
  undefined
);

export const OrganizationProvider = ({ children }: { children: ReactNode }) => {
  const [organization, setOrganization] =
    useState<IOrganization>(initialOrganization);
  const [selectedOrganization, setSelectedOrganization] = useState<{
    id: string;
    default: number;
    primaryMember: IMember;
  }>(initialSelectedOrganization);
  const [members, setMembers] = useState<IMember[]>([]);

  return (
    <OrganizationContext.Provider
      value={{
        organization,
        setOrganization,
        selectedOrganization,
        setSelectedOrganization,
        members,
        setMembers,
      }}
    >
      {children}
    </OrganizationContext.Provider>
  );
};

export function useOrganizationContext() {
  const context = useContext(OrganizationContext);
  if (!context) {
    throw new Error(
      "useOrganizationContext must be used within an OrganizationProvider"
    );
  }
  return context;
}
