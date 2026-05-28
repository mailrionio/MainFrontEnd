import Button from "../Button";
import GeneralModal from "../GeneralModal";

interface Props {
  title: string;
  subtitle?: string;
  content: string;
  handleClose: () => void;
  actionBtnClick: () => void;
  isLoading: boolean;
  width: string;
  height: string;
}

const DeleteConfirmation = ({
  actionBtnClick,
  content,
  handleClose,
  isLoading,
  title,
  subtitle,
  width,
  height,
}: Props) => {
  return (
    <GeneralModal
      title={title}
      width={width}
      height={height}
      handleClose={handleClose}
    >
      <div className="flex items-center justify-center mt-4">
        <div className="flex flex-col items-center text-center">
          {/* Content */}
          <p className="text-base font-medium leading-5 -tracking-tight mb-4 text-gray-800 dark:text-gray-200">
            {content}
          </p>

          {/* Subtitle */}
          {subtitle && (
            <h2 className="text-lg font-semibold leading-5 -tracking-tight mb-4 capitalize text-gray-900 dark:text-white">
              {subtitle}
            </h2>
          )}

          {/* Buttons */}
          <div className="flex items-center gap-2 mt-4">
            {/* Cancel Button */}
            <Button
              type="button"
              size="small"
              variant="outline"
              onClick={handleClose}
              text="Cancel"
            />

            {/* Delete Button */}
            <Button
              type="button"
              size="small"
              variant="danger"
              text={isLoading ? "Deleting..." : "Delete"}
              onClick={actionBtnClick}
              loading={isLoading}
            />
          </div>
        </div>
      </div>
    </GeneralModal>
  );
};

export default DeleteConfirmation;
