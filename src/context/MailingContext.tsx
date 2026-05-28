import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

interface MailingState {
  isLoading: boolean;
  mails: any | null;
  mailContent: any | null;
  mailCount: number;
  startReading: boolean;
  startReplying: boolean;
}

interface MailingContextValue extends MailingState {
  setIsloading: (value: boolean) => void;
  setMails: (value: any | null) => void;
  setMailContent: (value: any | null) => void;
  setMailCount: (value: number) => void;
  setStartReading: (value: boolean) => void;
  setStartReplying: (value: boolean) => void;
}

const MailingContext = createContext<MailingContextValue | undefined>(undefined);

const MAIL_COUNT_STORAGE_KEY = "mailrion_inbox_mail_count";

export const MailingProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoading, setIsloading] = useState<boolean>(false);
  const [mails, setMails] = useState<any | null>(null);
  const [mailContent, setMailContent] = useState<any | null>(null);
  const [mailCount, setMailCountState] = useState<number>(() => {
    try {
      if (typeof window === "undefined") return 0;
      const stored = window.localStorage.getItem(MAIL_COUNT_STORAGE_KEY);
      const parsed = stored != null ? Number(stored) : 0;
      return Number.isFinite(parsed) ? parsed : 0;
    } catch {
      return 0;
    }
  });
  const [startReading, setStartReading] = useState<boolean>(false);
  const [startReplying, setStartReplying] = useState<boolean>(false);

  // Persist mailCount so brief glitches / reloads don't drop it to 0
  useEffect(() => {
    try {
      if (typeof window === "undefined") return;
      window.localStorage.setItem(
        MAIL_COUNT_STORAGE_KEY,
        String(mailCount ?? 0)
      );
    } catch {
      // ignore storage errors
    }
  }, [mailCount]);

  const setMailCount = (value: number) => {
    setMailCountState(value);
  };

  const value = useMemo<MailingContextValue>(
    () => ({
      isLoading,
      mails,
      mailContent,
      mailCount,
      startReading,
      startReplying,
      setIsloading,
      setMails,
      setMailContent,
      setMailCount,
      setStartReading,
      setStartReplying,
    }),
    [isLoading, mails, mailContent, mailCount, startReading, startReplying]
  );

  return <MailingContext.Provider value={value}>{children}</MailingContext.Provider>;
};

export const useMailingContext = (): MailingContextValue => {
  const ctx = useContext(MailingContext);
  if (!ctx) throw new Error("useMailingContext must be used within MailingProvider");
  return ctx;
};
