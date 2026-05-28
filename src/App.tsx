import PageLoader from "./components/SkeletonLoaders/PageLoader";
import SubdomainView from "./pages/SubdomainView";
import { useUtil } from "./context/UtilProvider";
import { useEffect, useState } from "react";
import Routes from "./Routes";

const App = () => {
  const [isSubdomain, setIsSubdomain] = useState<boolean | null>(null);
  const [detectedSubdomain, setDetectedSubdomain] = useState<string | null>(
    null
  );
  const { theme } = useUtil();

  // Apply dark mode class to document element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    const checkSubdomain = () => {
      try {
        const host = window.location.hostname;

        if (host.includes("localhost")) {
          setIsSubdomain(false);
          setDetectedSubdomain(null);
          return;
        }

        // For production: check if we have a subdomain (more than 2 parts)
        const parts = host.split(".");

        if (parts.length > 2) {
          const subdomain = parts[0];

          if (
            subdomain === "www" ||
            subdomain === "api" ||
            subdomain === "mailrion"
          ) {
            setIsSubdomain(false);
            setDetectedSubdomain(null);
            return;
          }
          setIsSubdomain(true);
          setDetectedSubdomain(subdomain);
          return;
        }

        setIsSubdomain(false);
        setDetectedSubdomain(null);
      } catch (error) {
        setIsSubdomain(false);
        setDetectedSubdomain(null);
      }
    };

    checkSubdomain();
  }, []);

  // Show loading while checking subdomain
  if (isSubdomain === null) {
    return <PageLoader />;
  }

  // If it's a production subdomain, render the SubdomainView with the detected subdomain
  if (isSubdomain && detectedSubdomain) {
    return <SubdomainView subdomain={detectedSubdomain} />;
  }

  return (
    <div>
      <Routes />
    </div>
  );
};

export default App;
