import { EmailValidationProvider } from "./EmailValidationContext";
import { OrganizationProvider } from "./OrganizationContext";
import { UtilProvider } from "./UtilProvider";
import { AppProvider } from "./AppProvider";
import React from "react";
import { MailingProvider } from "./MailingContext";

export const RootProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <AppProvider>
      <UtilProvider>
        <OrganizationProvider>
          <MailingProvider>
            <EmailValidationProvider>{children}</EmailValidationProvider>
          </MailingProvider>
        </OrganizationProvider>
      </UtilProvider>
    </AppProvider>
  );
};
