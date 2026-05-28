import { GetASubdomainResponse } from "@/services/subdomain/subdomain-interfaces";
import { IGrapesCanvas } from "@/components/CustomEditor/config";
import PageLoader from "@/components/SkeletonLoaders/PageLoader";
import { contentHTML } from "@/helpers/content.helper";
import React, { useEffect, useState } from "react";

interface SubdomainContent {
  html: string;
  css: string;
  headContent: string;
  canvasData: IGrapesCanvas;
}

interface SubdomainViewProps {
  subdomain?: string; // Optional prop for production subdomains
}

const SubdomainView: React.FC<SubdomainViewProps> = ({
  subdomain: propSubdomain,
}) => {
  const [content, setContent] = useState<SubdomainContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState<boolean>(false);

  // Set document title when content is loaded
  useEffect(() => {
    if (content && content.headContent) {
      // Try to extract title from headContent if it contains a title tag
      const titleMatch = content.headContent.match(
        /<title[^>]*>(.*?)<\/title>/i
      );
      if (titleMatch) {
        document.title = titleMatch[1];
      }
    }
  }, [content]);

  useEffect(() => {
    const extractSubdomain = () => {
      // If subdomain is passed as prop (production), use it directly
      if (propSubdomain) {
        return propSubdomain;
      }

      // Otherwise, extract from URL (for localhost development)
      const host = window.location.hostname;
      const path = window.location.pathname;

      // Handle localhost case for development
      if (host.includes("localhost")) {
        // Check if we're on a subdomain path like /subdomain/vicolas
        if (path.startsWith("/subdomain/")) {
          const subdomain = path.split("/")[2]; // Extract "vicolas" from "/subdomain/vicolas"
          return subdomain;
        }
        return null;
      }

      // For production: check if we have a subdomain (more than 2 parts)
      const parts = host.split(".");
      if (parts.length > 2) {
        const subdomain = parts[0];
        // Don't show subdomain content for main domain
        if (
          subdomain === "www" ||
          subdomain === "app" ||
          subdomain === "mailrion" ||
          subdomain === "api"
        ) {
          return null;
        }
        return subdomain;
      }

      return null;
    };

    const subdomain = extractSubdomain();

    if (!subdomain) {
      // No valid subdomain found, redirect to main site
      if (window.location.hostname.includes("localhost")) {
        window.location.href = "/";
      } else {
        window.location.href = "https://mailrion.net";
      }
      return;
    }

    const fetchSubdomainContent = async () => {
      try {
        setIsLoading(true);
        setIsError(false);
        const APIURL = `https://api.mailrion.net/api/v1`;
        const response = await fetch(`${APIURL}/subdomains/${subdomain || ""}`);
        const data = (await response.json()) as GetASubdomainResponse;

        if (data.subdomain.attributes?.page) {
          const value = data.subdomain.attributes.page.attributes;
          setContent({
            html: value?.content?.html || "",
            css: value?.content?.css || "",
            headContent: value?.content?.headContent || "",
            canvasData: value?.canvasData || "",
          });
        }
      } catch (err: any) {
        console.error("Error fetching subdomain content:", err);
        if (err?.response?.status === 404) {
          setIsError(true);
        } else {
          setIsError(true);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchSubdomainContent();
  }, [propSubdomain]);

  // If no valid subdomain, show main site content
  if (isLoading) {
    return <PageLoader />;
  }

  if (isError) {
    return (
      <div className="min-h-dvh h-dvh overflow-auto bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-200">
        <div className="flex flex-col items-center justify-center min-h-dvh text-center p-5">
          <h1 className="text-4xl font-semibold mb-4">
            Failed to load content
          </h1>
          <p className="text-xl mb-8 max-w-[500px] w-full">
            This subdomain page could not be found or has no content.
          </p>
          <a
            href={
              window.location.hostname.includes("localhost")
                ? "/"
                : "https://mailrion.net"
            }
            className="inline-block py-3 px-6 bg-primary rounded-[6px] no-underline font-medium transition-colors hover:bg-primary-dark hover:underline"
          >
            Go Home
          </a>
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="min-h-dvh h-dvh overflow-auto bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-200">
        <div className="flex flex-col items-center justify-center min-h-dvh text-center p-5">
          <h1>No Content Available</h1>
          <p>This subdomain page exists but has no content.</p>
          <a
            href={
              window.location.hostname.includes("localhost")
                ? "/"
                : "https://mailrion.net"
            }
            className="inline-block py-3 px-6 bg-primary rounded-[6px] no-underline font-medium transition-colors hover:bg-primary-dark hover:underline"
          >
            Go to MailRion Homepage
          </a>
        </div>
      </div>
    );
  }

  const fullHtml = contentHTML({
    html: content.html || "",
    css: content.css || "",
    showIcon: true,
    showScripts: true,
    showTailwindScript: true,
    canvasData: content.canvasData,
  });

  return (
    <div className="subdomain-view">
      <iframe
        className="content-frame"
        srcDoc={fullHtml}
        title="Published Page"
        style={{
          width: "100%",
          height: "100vh",
          border: "none",
          display: "block",
        }}
      />
    </div>
  );
};

export default SubdomainView;
