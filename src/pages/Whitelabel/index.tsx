import usePageMetadata from "@/components/UsePageMetadata";
import GeneralModal from "@/components/GeneralModal";
import InputField from "@/components/InputField";
import PageHeader from "@/components/PageHeader";
import { useQueryParams } from "@/helpers";
import Button from "@/components/Button";
import { Link } from "react-router-dom";
import { useState } from "react";

const Whitelabel = () => {
  const selectedQuery = useQueryParams("selected");
  const [selected, setSelected] = useState<string>(selectedQuery || "");
  const [custom_domain, setCustom_domain] = useState("");
  const [custom_url, setCustom_url] = useState("");
  const [brand_name, setBrand_name] = useState("");
  const [brand_theme, setBrand_theme] = useState("");

  usePageMetadata({
    title: "White label",
    description: "Create and manage white label users here.",
  });

  const handleClose = () => {
    setSelected("");
    window.history.replaceState({}, "", `${window.location.pathname}?`);
  };

  function ConfigfureWhitelabel() {
    return (
      <GeneralModal
        title="Configure White Label"
        subTitle="Setup a custom name for your mailrion account to personalize your links to match your brand."
        handleClose={() => setSelected("")}
        width={"850px"}
        height="550px"
      >
        <form className="p-4">
          <h3 className="text-base mb-4 text-gray-800 dark:text-gray-100">
            Create a NAME record from your domain registrar and point it to <span className="text-primary lowercase">mailrion.com</span> or A record to <span className="text-primary lowercase">38.242.153.189</span>
          </h3>

          <InputField
            placeholder="Customize your mailrion domain"
            type="text"
            name="custom_domain"
            label="Customize subdomain (e.g. mail.yourdomain.com)"
            classes="input-field"
            value={custom_domain}
            required
            handleChange={(e) => setCustom_domain(e.target.value)}
          />

          <InputField
            placeholder="Custom url"
            type="text"
            name="custom_url"
            label="Your custom URL"
            classes="input-field"
            value={custom_url}
            required
            handleChange={(e) => setCustom_url(e.target.value)}
          />

          <InputField
            placeholder="Enter brand name"
            type="text"
            name="brand_name"
            label="Your brand name"
            classes="input-field"
            value={brand_name}
            required
            handleChange={(e) => setBrand_name(e.target.value)}
          />

          <InputField
            placeholder="Enter your brand theme (e.g. Purple or #800080 in hex)"
            type="text"
            name="brand_theme"
            label="Your brand theme"
            classes="input-field"
            value={brand_theme}
            required
            handleChange={(e) => setBrand_theme(e.target.value)}
          />

          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 mt-6">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <Button size="small" text="Upload brand logo" className="whitespace-nowrap" plusIcon />
              <Button size="small" text="Save brand details" className="whitespace-nowrap" arrIcon />
            </div>
          </div>
        </form>
      </GeneralModal>
    );
  }

  return (
    <div className="h-[calc(100dvh-80px)] mt-20 px-4 sm:px-6 lg:px-8 py-8 overflow-auto bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      <PageHeader title="White Label" subtitle="" useBackArrow backLink={-1} />
      {selected === "" ? (
        <div className="p-4 mt-8">
          <h3 className="text-2xl font-semibold text-center">What do you have in mind?</h3>
          <div className="flex-wrap flex items-center justify-center mt-2 gap-4">
            <div
              className="flex items-center justify-center p-2 border border-gray-300 dark:border-gray-700 rounded-md cursor-pointer hover:bg-primary hover:text-white transition-colors"
              onClick={() => {
                setSelected('configure-white-label');
                window.history.replaceState({}, '', `${window.location.pathname}?configure-white-label`);
              }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="mr-2">
                <path fillRule="evenodd" clipRule="evenodd" d="M6 2.25V3.84451C7.29392 4.17755 8.25 5.35212 8.25 6.75C8.25 8.14788 7.29392 9.32245 6 9.65549V15.75C6 16.1642 5.66421 16.5 5.25 16.5C4.83579 16.5 4.5 16.1642 4.5 15.75L4.5 9.65549C3.20608 9.32245 2.25 8.14788 2.25 6.75C2.25 5.35212 3.20608 4.17755 4.5 3.84451L4.5 2.25C4.5 1.83579 4.83579 1.5 5.25 1.5C5.66421 1.5 6 1.83579 6 2.25ZM3.75 6.75C3.75 5.92157 4.42157 5.25 5.25 5.25C6.07843 5.25 6.75 5.92157 6.75 6.75C6.75 7.57843 6.07843 8.25 5.25 8.25C4.42157 8.25 3.75 7.57843 3.75 6.75Z" />
                <path fillRule="evenodd" clipRule="evenodd" d="M12 14.1555V15.75C12 16.1642 12.3358 16.5 12.75 16.5C13.1642 16.5 13.5 16.1642 13.5 15.75V14.1555C14.7939 13.8225 15.75 12.6479 15.75 11.25C15.75 9.85212 14.7939 8.67755 13.5 8.34451V2.25C13.5 1.83579 13.1642 1.5 12.75 1.5C12.3358 1.5 12 1.83579 12 2.25V8.34451C10.7061 8.67755 9.75 9.85212 9.75 11.25C9.75 12.6479 10.7061 13.8225 12 14.1555ZM14.25 11.25C14.25 10.4216 13.5784 9.75 12.75 9.75C11.9216 9.75 11.25 10.4216 11.25 11.25C11.25 12.0784 11.9216 12.75 12.75 12.75C13.5784 12.75 14.25 12.0784 14.25 11.25Z" />
              </svg>
              <h4 className="font-medium">Configure white label</h4>
            </div>

            <Link
              to="/white-label/manage-users"
              className="flex items-center justify-center p-2 border border-gray-300 dark:border-gray-700 rounded-md cursor-pointer hover:bg-primary hover:text-white transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="mr-2">
                <path fillRule="evenodd" clipRule="evenodd" d="M10.5 2.25C8.0147 2.25 5.99998 4.26472 5.99998 6.75C5.99998 9.23528 8.0147 11.25 10.5 11.25C12.9853 11.25 15 9.23528 15 6.75C15 4.26472 12.9853 2.25 10.5 2.25ZM7.49998 6.75C7.49998 5.09315 8.84313 3.75 10.5 3.75C12.1568 3.75 13.5 5.09315 13.5 6.75C13.5 8.40685 12.1568 9.75 10.5 9.75C8.84313 9.75 7.49998 8.40685 7.49998 6.75Z" />
                <path d="M6.11653 15.3954C5.89816 15.7474 5.4358 15.8557 5.08383 15.6373C4.73185 15.4189 4.62355 14.9566 4.84192 14.6046C5.86898 12.9492 7.97008 11.25 10.5 11.25C13.0299 11.25 15.131 12.9492 16.1581 14.6046C16.3764 14.9566 16.2681 15.4189 15.9162 15.6373C15.5642 15.8557 15.1018 15.7474 14.8834 15.3954C14.0418 14.0389 12.3632 12.75 10.5 12.75C8.63674 12.75 6.95815 14.0389 6.11653 15.3954Z" />
              </svg>
              <h4 className="font-medium">Manage users</h4>
            </Link>
          </div>
        </div>
      ) : (
        selected === 'configure-white-label' && <ConfigfureWhitelabel />
      )}
    </div>
  );
};

export default Whitelabel;
