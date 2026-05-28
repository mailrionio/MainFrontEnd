import { useCreateSubdomain } from "@/services/subdomain/use-subdomain";
import React, { useState, useCallback } from "react";
import GeneralModal from "../GeneralModal";
import InputField from "../InputField";
import Button from "../Button";
import { toast } from "sonner";

interface PublishModalProps {
  isOpen: boolean;
  onClose: () => void;
  pageId: string;
  onSave?: () => Promise<void>;
  isSavingBeforePublish?: boolean;
}

type PublishType = "subdomain" | "custom";

const PublishModal: React.FC<PublishModalProps> = ({
  isOpen,
  onClose,
  pageId,
  onSave,
  isSavingBeforePublish,
}) => {
  const [publishType, setPublishType] = useState<PublishType>("subdomain");
  const [subdomain, setSubdomain] = useState("");
  const [customDomain, setCustomDomain] = useState("");
  const [error, setError] = useState("");
  const { mutateAsync, isPending: isLoading } = useCreateSubdomain();

  const reservedWords = [
    "app",
    "api",
    "admin",
    "www",
    "mail",
    "ftp",
    "smtp",
    "pop",
    "imap",
    "ns1",
    "ns2",
    "dns",
    "cdn",
    "static",
    "assets",
    "images",
    "files",
    "blog",
    "shop",
    "store",
    "help",
    "support",
    "docs",
    "status",
    "webmail",
    "cpanel",
    "whm",
    "plesk",
    "server",
    "hosting",
    "domain",
  ];

  const validateSubdomain = useCallback((value: string): string => {
    if (!value.trim()) return "Subdomain is required";
    if (value.length < 3) return "Subdomain must be at least 3 characters long";
    if (value.length > 63)
      return "Subdomain must be less than 63 characters long";
    if (!/^[a-z0-9-]+$/.test(value))
      return "Subdomain can only contain lowercase letters, numbers, and hyphens";
    if (value.startsWith("-") || value.endsWith("-"))
      return "Subdomain cannot start or end with a hyphen";
    if (value.includes("--"))
      return "Subdomain cannot contain consecutive hyphens";
    if (reservedWords.includes(value.toLowerCase()))
      return `"${value}" is a reserved word and cannot be used`;
    return "";
  }, []);

  const validateCustomDomain = useCallback((value: string): string => {
    if (!value.trim()) return "Custom domain is required";
    const domainRegex =
      /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    if (!domainRegex.test(value)) return "Please enter a valid domain name";
    if (value.length > 253) return "Domain name is too long";
    return "";
  }, []);

  const handleSubdomainChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value.toLowerCase();
      setSubdomain(value);
      setError(validateSubdomain(value));
    },
    [validateSubdomain]
  );

  const handleCustomDomainChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value.toLowerCase();
      setCustomDomain(value);
      setError(validateCustomDomain(value));
    },
    [validateCustomDomain]
  );

  const handlePublishTypeChange = useCallback((type: PublishType) => {
    setPublishType(type);
    setError("");
    setSubdomain("");
    setCustomDomain("");
  }, []);

  const handlePublish = useCallback(async () => {
    const validationError =
      publishType === "subdomain"
        ? validateSubdomain(subdomain)
        : validateCustomDomain(customDomain);

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");

    try {
      const domainToUse =
        publishType === "subdomain" ? subdomain : customDomain;
      const response = await mutateAsync({
        subdomain: domainToUse,
        page_id: pageId,
      });

      if (response?.message) {
        toast.success("Page published successfully!");
        // Save data content
        if (onSave) await onSave();
        onClose();        

        const host = window.location.hostname;
        const url = host.includes("localhost")
          ? `/subdomain/${domainToUse}`
          : `https://${domainToUse}.mailrion.net`;

        window.open(url, "_blank");
      } else {
        setError("Failed to publish page. Please try again.");
      }
    } catch (error: any) {
      setError(error?.message || "Failed to publish page. Please try again.");
    }
  }, [
    publishType,
    subdomain,
    customDomain,
    pageId,
    onClose,
    validateSubdomain,
    validateCustomDomain,
    mutateAsync,
  ]);

  const handleKeyPress = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && !isLoading && !error) handlePublish();
    },
    [isLoading, error, handlePublish]
  );

  if (!isOpen) return null;

  return (
    <GeneralModal
      title="Publish Page"
      subTitle="Choose how you want to publish your page"
      width="600px"
      height="auto"
      handleClose={onClose}
    >
      <div className="p-5 flex flex-col gap-5">
        {/* Publish Type Selector */}
        <div className="flex flex-col gap-3">
          <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer">
            <input
              type="radio"
              name="publishType"
              value="subdomain"
              checked={publishType === "subdomain"}
              onChange={() => handlePublishTypeChange("subdomain")}
              className="w-4 h-4 text-primary focus:ring-primary-dark"
            />
            <span className="font-medium text-gray-900 dark:text-white">
              Use MailRion Subdomain
            </span>
          </label>

          <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer">
            <input
              type="radio"
              name="publishType"
              value="custom"
              checked={publishType === "custom"}
              onChange={() => handlePublishTypeChange("custom")}
              className="w-4 h-4 text-primary focus:ring-primary-dark"
            />
            <span className="font-medium text-gray-900 dark:text-white">
              Use Custom Domain
            </span>
          </label>
        </div>

        {/* Subdomain Input */}
        {publishType === "subdomain" ? (
          <div className="flex flex-col gap-4">
            <InputField
              label="Subdomain"
              placeholder="Enter subdomain (e.g., mycompany)"
              value={subdomain}
              handleChange={handleSubdomainChange}
              onKeyPress={handleKeyPress}
              required
              name="subdomain"
            />

            {/* Preview */}
            <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <span className="font-medium text-gray-600 dark:text-gray-400">
                Preview:
              </span>
              <span className="font-mono text-primary font-semibold">
                {subdomain
                  ? `${subdomain}.mailrion.net`
                  : "yourname.mailrion.net"}
              </span>
            </div>

            {/* Reserved Words Info */}
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Note:</strong> Cannot use reserved words like "app",
              "api", "www", etc.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <InputField
              label="Custom Domain"
              placeholder="Enter your domain (e.g., mycompany.com)"
              value={customDomain}
              handleChange={handleCustomDomainChange}
              onKeyPress={handleKeyPress}
              required
              name="customDomain"
            />

            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Note:</strong> Make sure your domain is properly
              configured with DNS settings pointing to MailRion servers.
            </p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md text-sm text-red-700 dark:text-red-400">
            {error}
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-2 mt-3">
          <Button
            text="Cancel"
            variant="outline"
            onClick={onClose}
            disabled={isLoading || isSavingBeforePublish}
            className="px-4"
          />
          <Button
            text={
              isLoading || isSavingBeforePublish ? "Publishing..." : "Publish"
            }
            onClick={handlePublish}
            disabled={
              isLoading ||
              isSavingBeforePublish ||
              !!error ||
              (publishType === "subdomain"
                ? !subdomain.trim()
                : !customDomain.trim())
            }
            loading={isLoading || isSavingBeforePublish}
            className="px-4"
          />
        </div>
      </div>
    </GeneralModal>
  );
};

export default PublishModal;
