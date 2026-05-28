import { createContext, useContext, useMemo, useState } from "react";
import { SubAccount, UserResp } from "@/services/auth/auth-interface";

type PageSearchState = { content: string; show: boolean };

interface AppContextValue {
  selectedOrganizationId: string | null;
  setSelectedOrganizationId: (id: string | null) => void;
  pageSearch: PageSearchState;
  setPageSearch: (s: PageSearchState) => void;
  userToken: string | null;
  setUserToken: (token: string | null) => void;
  user: UserResp;
  setUser: (user: UserResp) => void;
  subAccount: SubAccount;
  setSubAccount: (sub: SubAccount) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [selectedOrganizationId, setSelectedOrganizationId] = useState<string | null>(null);
  const [pageSearch, setPageSearch] = useState<PageSearchState>({ content: "", show: false });
  const [userToken, setUserToken] = useState<string | null>(() => {
    return sessionStorage.getItem('userToken');
  });
  const [user, setUser] = useState<UserResp>(() => {
    return JSON.parse(sessionStorage.getItem('user') || '{}');
  });
  const [subAccount, setSubAccount] = useState<SubAccount>(() => {
    return JSON.parse(sessionStorage.getItem('subAccount') || '{}');
  });

  const value = useMemo(
    () => ({
      selectedOrganizationId,
      setSelectedOrganizationId,
      pageSearch,
      setPageSearch,
      userToken,
      setUserToken,
      user,
      setUser,
      subAccount,
      setSubAccount,
    }),
    [
      selectedOrganizationId,
      pageSearch,
      userToken,
      user,
      subAccount
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
};

// Focused hook for user-related data so consumers don't need to know AppContext shape
export const useUser = () => {
  const ctx = useAppContext();
  return {
    user: ctx.user,
    setUser: ctx.setUser,
    subAccount: ctx.subAccount,
    setSubAccount: ctx.setSubAccount,
    userToken: ctx.userToken,
    setUserToken: ctx.setUserToken
  } as const;
};
