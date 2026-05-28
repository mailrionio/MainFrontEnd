import ImageWithFallback from "@/components/ImageWithFallback/ImageWithFallback";
import { useEmailTemplates } from "./useEmailTemplates";
import GeneralModal from "@/components/GeneralModal";
import { Fragment, useMemo, memo } from "react";
import { AiOutlinePlus } from "react-icons/ai";
import { emailTempData } from "@/templates";
import "./email-templates.scss";

interface EmailTemplate {
  label: string;
  media: string;
  content: {
    home: string;
  };
}

interface EmailTemplatesModalProps {
  handleClose: () => void;
  hasContent: boolean;
  campaignName: string;
  updateCampaign: (showToast?: boolean) => Promise<void>;
}

// Memoized template item component for better performance
const TemplateItem = memo(
  ({
    template,
    onView,
    onEdit,
  }: {
    template: EmailTemplate;
    onView: (label: string) => void;
    onEdit: (label: string) => void;
  }) => {
    const handleViewClick = () => {
      onView(template.label);
    };

    const handleEditClick = () => {
      onEdit(template.label);
    };

    return (
      <li className="w-full border-none will-change-transform">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[15px] will-change-transform bg-gray-200 dark:bg-gray-700 group">
          <ImageWithFallback
            src={template.media}
            alt={template.label}
            className="w-full h-full object-cover"
          />

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/75 transform translate-y-[250px] transition-transform duration-200 ease-in-out group-hover:translate-y-0 will-change-transform" />

          {/* Buttons */}
          <div className="flex flex-col items-center absolute top-1/2 left-0 right-0 mx-auto z-10 gap-2 transform translate-y-[250px] transition-transform duration-200 ease-in-out group-hover:-translate-y-1/2 will-change-transform px-3">
            <button
              onClick={handleViewClick}
              type="button"
              className="cursor-pointer border border-primary text-primary rounded-full font-medium text-sm px-10 py-2 transition-all duration-200 focus:outline-2 focus:outline-primary hover:bg-primary-dark hover:border-primary-dark hover:text-white"
            >
              View
            </button>
            <button
              onClick={handleEditClick}
              type="button"
              className="cursor-pointer border border-primary bg-primary text-white rounded-full font-medium text-sm px-10 py-2 transition-all duration-200 focus:outline-2 focus:outline-primary hover:bg-primary-dark hover:border-primary-dark"
            >
              Edit
            </button>
          </div>
        </div>
        <p className="mt-2 truncate text-gray-700 dark:text-gray-300">
          {template.label}
        </p>
      </li>
    );
  }
);

TemplateItem.displayName = "TemplateItem";

// Memoized blank template component
const BlankTemplate = memo(({ onClick }: { onClick: () => void }) => (
  <li className="w-full border-none">
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      className="flex justify-center items-center cursor-pointer border border-gray-300 text-gray-400 aspect-[16/9] rounded-[15px] text-5xl transition-all duration-200 focus:outline-2 focus:outline-primary hover:text-primary hover:border-primary"
    >
      <AiOutlinePlus />
    </div>
    <p className="mt-2 text-gray-700 dark:text-gray-300">Blank</p>
  </li>
));

BlankTemplate.displayName = "BlankTemplate";

const EmailTemplatesModal = memo(
  ({
    handleClose,
    updateCampaign,
    hasContent,
    campaignName,
  }: EmailTemplatesModalProps) => {
    // Use custom hook for business logic
    const {
      handleOnContinue,
      handleOnClickBlank,
      handleTemplateView,
      handleTemplateEdit,
    } = useEmailTemplates({ campaignName, updateCampaign });

    // Memoize email templates data
    const emailTemplates = useMemo(
      () =>
        Object.entries(emailTempData["Email"] as Record<string, EmailTemplate>),
      []
    );

    return (
      <GeneralModal
        title="Email Templates"
        subTitle="Select from these email templates or create from scratch"
        height="580px"
        maxWidth="!max-w-3xl relative"
        handleClose={handleClose}
      >
        <ul className="flex-1 overflow-y-auto scroll-smooth grid w-full list-none m-0 mb-10 pt-2 pr-2 gap-x-5 gap-y-6 grid-cols-[repeat(auto-fit,minmax(200px,1fr))] sm:grid-cols-2 md:grid-cols-3">
          {emailTemplates.map(([key, template], idx) => (
            <Fragment key={key}>
              {idx === 0 && <BlankTemplate onClick={handleOnClickBlank} />}
              <TemplateItem
                template={template}
                onView={handleTemplateView}
                onEdit={handleTemplateEdit}
              />
            </Fragment>
          ))}
        </ul>
        {hasContent && (
          <div className="absolute bottom-0 left-0 w-full px-6 py-2 flex justify-end border-t border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 backdrop-blur-md">
            <button
              className="cursor-pointer border border-gray-700 text-gray-700 dark:border-gray-300 dark:text-gray-300 rounded-full font-medium text-[0.7rem] py-2 px-4 transition-all duration-200 hover:border-primary hover:text-primary focus:outline-2 focus:outline-primary"
              onClick={handleOnContinue}
              type="button"
            >
              Continue Editing
            </button>
          </div>
        )}
      </GeneralModal>
    );
  }
);

EmailTemplatesModal.displayName = "EmailTemplatesModal";

export default EmailTemplatesModal;
