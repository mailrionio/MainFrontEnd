import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type TemplateData = {
  category: string | null;
  label: string | null;
};

type ThemeType = "dark" | "light"

type PageSearch = { content: string; show: boolean };

interface UtilContextValue {
  searchQuery: string;
  setSearchQuery: (q: string) => void;

  usePageSearch: PageSearch;
  setPageSearch: (v: PageSearch) => void;

  theme: ThemeType;
  setTheme: (t: ThemeType) => void;

  userPreffered: string;
  setUserPreffered: (v: string) => void;

  globalLoader: { loading: boolean; message?: string };
  setGlobalLoader: (v: { loading: boolean; message?: string }) => void;

  pageName: string;
  setPageName: (v: string) => void;

  campaignName: string;
  setCampaignName: (v: string) => void;

  isCampaign: boolean;
  setIsCampaign: (v: boolean) => void;

  step: Record<number, boolean>;
  setToggleStep: (stepNumber: number) => void;

  initPage: boolean;
  setInitPage: (v: boolean) => void;

  template: TemplateData;
  setTemplate: (v: TemplateData) => void;

  showBuilder: boolean;
  setShowBuilder: (v: boolean) => void;
}

const UtilContext = createContext<UtilContextValue | undefined>(undefined);

export const UtilProvider = ({ children }: { children: React.ReactNode }) => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [usePageSearch, setPageSearch] = useState<PageSearch>({ content: "This page", show: false });
  const [theme, _setTheme] = useState<ThemeType>(() => localStorage.getItem("theme") as ThemeType || "light");
  const [userPreffered, setUserPreffered] = useState<string>("");
  const [globalLoader, setGlobalLoader] = useState<{ loading: boolean; message?: string }>({ loading: false, message: "" });
  const [pageName, setPageName] = useState<string>("");
  const [campaignName, setCampaignName] = useState<string>("");
  const [isCampaign, setIsCampaign] = useState<boolean>(() => JSON.parse(localStorage.getItem("isCampaign") || "false") || false);
  const [step, setStep] = useState<Record<number, boolean>>({ 1: false, 2: false });
  const [initPage, setInitPage] = useState(true);
  const [template, setTemplate] = useState<TemplateData>(() => ({
    category: JSON.parse(localStorage.getItem("category") || "null") || null,
    label: JSON.parse(localStorage.getItem("label") || "null") || null,
  }));
  const [showBuilder, setShowBuilder] = useState<boolean>(() => JSON.parse(localStorage.getItem("showBuilder") || "false") || false);

  const setTheme = useCallback((t: ThemeType) => {
    _setTheme(t);
    localStorage.setItem("theme", t);
  }, []);

  const setToggleStep = useCallback((stepNumber: number) => {
    setStep((prev) => ({ ...prev, [stepNumber]: !prev[stepNumber] }));
  }, []);

  // Persist specific fields
  useEffect(() => {
    localStorage.setItem("isCampaign", JSON.stringify(isCampaign));
  }, [isCampaign]);

  useEffect(() => {
    localStorage.setItem("category", JSON.stringify(template.category));
    localStorage.setItem("label", JSON.stringify(template.label));
  }, [template]);

  useEffect(() => {
    localStorage.setItem("showBuilder", JSON.stringify(showBuilder));
  }, [showBuilder]);

  const value = useMemo<UtilContextValue>(
    () => ({
      searchQuery,
      setSearchQuery,
      usePageSearch,
      setPageSearch,
      theme,
      setTheme,
      userPreffered,
      setUserPreffered,
      globalLoader,
      setGlobalLoader,
      pageName,
      setPageName,
      campaignName,
      setCampaignName,
      isCampaign,
      setIsCampaign,
      step,
      setToggleStep,
      initPage,
      setInitPage,
      template,
      setTemplate,
      showBuilder,
      setShowBuilder,
    }),
    [
      searchQuery,
      usePageSearch,
      theme,
      userPreffered,
      globalLoader,
      pageName,
      campaignName,
      isCampaign,
      step,
      initPage,
      template,
      showBuilder,
      setTheme,
      setToggleStep,
    ]
  );

  return <UtilContext.Provider value={value}>{children}</UtilContext.Provider>;
};

export const useUtil = () => {
  const ctx = useContext(UtilContext);
  if (!ctx) throw new Error("useUtil must be used within UtilProvider");
  return ctx;
};


