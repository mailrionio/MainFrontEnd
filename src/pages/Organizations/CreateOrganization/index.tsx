import { useCreateOrganization } from "@/services/organization/use-organization";
import GeneralModal from "@/components/GeneralModal";
import { ChangeEvent, FC, useState } from "react";
import InputField from "@/components/InputField";
import Button from "@/components/Button";
import repImg from "./imgs/resImg.svg";
import { toast } from "sonner";
import { FaPlus } from "react-icons/fa";

interface props {
  handleclose: () => void;
}

const CreateNewOrganization: FC<props> = ({ handleclose }) => {
  const [file, setFile] = useState<File | null>(null);
  const [logo, setLogo] = useState<string | null>(null);
  const [organizationName, setOrganizationName] = useState<string>("");
  const { mutate, isPending: isLoading } = useCreateOrganization();
  const [hostname, setHostname] = useState<string>("");

  const handleLogoChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const file = e.target.files[0];

    // Check file size
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size should be less than 2MB.");
      return;
    }

    // Create a promise to wait for the image to load
    const loadImage = (file: File) => {
      return new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject();
        img.src = URL.createObjectURL(file);
      });
    };

    // Load the image and perform validation
    loadImage(file)
      .then((img: HTMLImageElement) => {
        // Check image dimensions
        if (img.width > 512 || img.height > 512) {
          toast.error("Image dimensions should be less than 512x512.");
          return;
        }
        setFile(file);
        setLogo(img.src);
      })
      .catch(() => {
        toast.error("Failed to load the image.");
      });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) {
      toast.error("Please upload a logo.");
      return;
    }
    if (!organizationName) {
      toast.error("Please enter organization name.");
      return;
    }
    if (!hostname) {
      toast.error("Please enter organization domain.");
      return;
    }

    mutate(
      { organization: organizationName, hostname, logo: file },
      {
        onSuccess: () => {
          handleclose();
          setTimeout(() => {
            window.location.reload();
          }, 5000);
        },
      }
    );
  };

  return (
    <GeneralModal
      title="Create organization"
      subTitle="Provide details about your organization to start"
      width="600px"
      height="505px"
      handleClose={handleclose}
    >
      <form className="space-y-6 dark:text-gray-100" onSubmit={handleSubmit}>
        <div className="flex justify-between items-center border-b border-gray-300 dark:border-gray-700 pb-4 my-5 flex-wrap md:flex-nowrap">
          <div className="flex items-center">
            <div className="w-24 h-24 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-2xl mr-3 shrink-0">
              {logo ? (
                <img
                  src={logo}
                  className="w-full h-full object-contain"
                  alt=""
                />
              ) : (
                <img
                  src={repImg}
                  alt="placeholder"
                  className="w-full h-full object-contain dark:invert dark:border dark:border-gray-500 dark:rounded-md"
                />
              )}
            </div>
            <div>
              <h4 className="text-gray-800 dark:text-gray-200 text-sm font-medium mb-1">
                Organization logo
              </h4>
              <p className="text-gray-500 dark:text-gray-400 text-xs leading-5">
                512px X 512px
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-xs leading-5">
                Max: 2mb
              </p>
            </div>
          </div>
          <label
            htmlFor="uploadLogo"
            className="flex items-center justify-center text-sm gap-1 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 px-4 py-2 rounded-lg cursor-pointer mt-4 md:mt-0 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            <FaPlus /> Upload Photo
            <input
              type="file"
              name="upload_logo"
              onChange={handleLogoChange}
              id="uploadLogo"
              hidden
              accept="image/*"
            />
          </label>
        </div>
        <div className="space-y-5">
          <InputField
            handleChange={(e) => setOrganizationName(e.target.value)}
            name="organizationName"
            classes=""
            value={organizationName}
            placeholder="Company name"
            label="Organization name"
            required
          />

          <div className="w-full">
            {/* Label */}
            <label
              htmlFor="hostname"
              className="block text-base font-medium text-gray-700 dark:text-gray-300"
            >
              Hostname
              <span className="text-red-600 ml-1">*</span>
            </label>

            {/* Input Container */}
            <div className="mt-1.5 relative">
              <div className="flex items-center rounded-lg border border-gray-300 bg-white dark:border-gray-600 dark:bg-gray-800 hover:border-primary dark:hover:border-primary-dark focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/30 transition-all duration-200">
                <label
                  htmlFor="hostname"
                  className="px-3.5 py-2.5 text-base font-medium text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700 border-r border-gray-300 dark:border-gray-600 rounded-l-lg"
                >
                  https://
                </label>
                <InputField
                  type="text"
                  name="hostname"
                  value={hostname}
                  placeholder="example.com"
                  handleChange={(e) => setHostname(e.target.value)}
                  classes="!m-0 !h-full"
                  hideInputStyle
                  required
                />
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center mt-4 pt-2 border-t border-transparent md:border-t-0">
          <div className="flex items-center">
            <Button
              size="small"
              variant="outline"
              type="button"
              text="Cancel"
              onClick={handleclose}
            />

            <Button
              arrIcon
              size="small"
              type="submit"
              text="Create organization"
              loading={isLoading}
            />
          </div>
        </div>
      </form>
    </GeneralModal>
  );
};

export default CreateNewOrganization;
