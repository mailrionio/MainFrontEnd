import React, { createContext, useContext, useState, ReactNode } from "react";
import { IEmailResultsType } from "@/config";

interface EmailValidationContextType {
  emailDetails: IEmailResultsType;
  setEmailDetails: React.Dispatch<React.SetStateAction<IEmailResultsType>>;
  isValidationLoading: boolean;
  setIsValidationLoading: React.Dispatch<React.SetStateAction<boolean>>;
  emailList: any[];
  setEmailList: React.Dispatch<React.SetStateAction<any[]>>;
}

const initialEmailDetails: IEmailResultsType = {
  id: 0,
  file_name: "",
  bad_email_cloud_url: "",
  good_email_cloud_url: "",
  bad_email_count: 0,
  good_email_count: 0,
  total_email_upload: 0,
  good_email_percentage: 0,
  bad_email_percentage: 0,
  file_size: 0,
  file_type: "",
  date_created: "",
  attributes: undefined,
};

const EmailValidationContext = createContext<
  EmailValidationContextType | undefined
>(undefined);

export const EmailValidationProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [emailDetails, setEmailDetails] =
    useState<IEmailResultsType>(initialEmailDetails);
  const [isValidationLoading, setIsValidationLoading] =
    useState<boolean>(false);
  const [emailList, setEmailList] = useState<any[]>([]);

  return (
    <EmailValidationContext.Provider
      value={{
        emailDetails,
        setEmailDetails,
        isValidationLoading,
        setIsValidationLoading,
        emailList,
        setEmailList,
      }}
    >
      {children}
    </EmailValidationContext.Provider>
  );
};

export function useEmailValidationContext() {
  const context = useContext(EmailValidationContext);
  if (!context) {
    throw new Error(
      "useEmailValidationContext must be used within an EmailValidationProvider"
    );
  }
  return context;
}
