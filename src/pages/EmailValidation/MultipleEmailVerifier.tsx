import { useEmailValidationContext } from "@/context/EmailValidationContext";
import { ConvertFileNumberToSize, truncateText } from "@/helpers";
import { useNavigate, useParams } from "react-router-dom";
import { AiOutlineCloudUpload } from "react-icons/ai";
import GeneralModal from "@/components/GeneralModal";
import { useUser } from "@/context/AppProvider";
import { IEmailResultsType } from "@/config";
import Button from "@/components/Button";
import { useState } from "react";
import { toast } from "sonner";
import axios from "axios";

interface Props {
  handleclose: () => void;
}

export function MultipleEmailVerifier({ handleclose }: Props) {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [file, setFile] = useState<File | undefined>();
  const [cancelTokenSource, setCancelTokenSource] = useState<any>(null);
  const [progress, setProgress] = useState<number>(0);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "ready" | "done" | "failed">("idle");
  const { setEmailDetails } = useEmailValidationContext();
  const { userToken } = useUser();

  const handleUpload = async (fileObj: File) => {
    setUploadStatus("ready");
    if (!fileObj) return;

    const formData = new FormData();
    formData.append("excel", fileObj);

    const source = axios.CancelToken.source();
    setCancelTokenSource(source);

    try {
      const res = await axios.post(
        "organizations/tools/emails/cleaners",
        formData,
        {
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / (progressEvent.total || 1)
            );
            setProgress(percentCompleted);
          },
          cancelToken: source.token,
          headers: {
            "Content-Type": "multipart/form-data",
            authorization: `Bearer ${userToken}`,
          },
        }
      );

      setUploadStatus("done");
      if (res?.status === 200 || res?.status === 201) {
        setEmailDetails(res.data.message as IEmailResultsType);
        navigate(`/organization/${id}/email-validation/email-details`);
      }
    } catch (error: any) {
      console.error("Error uploading file:", error);
      setUploadStatus("failed");

      const errorMsg = error?.response?.data?.message;
      if (errorMsg === 'Undefined array key "emails"') {
        toast.error(
          "The file must contain a single header called 'emails', and emails listed below it for filtering and MX verification."
        );
      } else {
        toast.error(
          `Email validation failed: ${errorMsg || "Unknown error occurred"}`
        );
      }
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      const validTypes = [
        "text/csv",
        "application/vnd.ms-excel",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      ];
      if (!validTypes.includes(selectedFile.type)) {
        toast.error("Please upload a valid CSV or Excel file (.csv, .xls, .xlsx)");
        return;
      }
      setFile(selectedFile);
      handleUpload(selectedFile);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const droppedFile = event.dataTransfer.files?.[0];
    if (droppedFile) {
      const validTypes = [
        "text/csv",
        "application/vnd.ms-excel",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      ];
      if (!validTypes.includes(droppedFile.type)) {
        toast.error("Invalid file type. Only CSV and Excel files are allowed.");
        return;
      }
      setFile(droppedFile);
      handleUpload(droppedFile);
    }
  };

  const handleCancel = () => {
    setFile(undefined);
    setUploadStatus("idle");
    setProgress(0);
    if (cancelTokenSource) {
      cancelTokenSource.cancel("Upload canceled by user");
    }
    toast.info("Upload canceled");
  };

  const getProgressBarColor = () => {
    if (uploadStatus === "done") return "bg-green-500";
    if (uploadStatus === "failed") return "bg-red-500";
    return "bg-primary";
  };

  const getBorderColor = () => {
    if (uploadStatus === "done") return "border-green-500";
    if (uploadStatus === "failed") return "border-red-500";
    if (uploadStatus === "ready") return "border-primary";
    return "border-dashed border-gray-400 dark:border-gray-600";
  };

  return (
    <GeneralModal
      title="Multiple Email Verification"
      handleClose={handleclose}
      width="600px"
      height={
        uploadStatus === "ready" || uploadStatus === "failed"
          ? "280px"
          : "420px"
      }
    >
      {/* Upload Area */}
      {!file ? (
        <div className="p-6 space-y-4">
          <p className="text-sm text-gray-700 dark:text-gray-300 text-center">
            Upload a file containing the email addresses you want to validate
            <br />
            <span className="block mt-3 text-primary font-medium">
              Note: The file must contain a single header called "emails", and emails listed below it for filtering and MX verification.
            </span>
          </p>

          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className={`mx-auto w-full max-w-md border-2 ${getBorderColor()} rounded-xl p-8 text-center cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-gray-800`}
          >
            <AiOutlineCloudUpload className="mx-auto h-12 w-12 text-primary" />
            <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
              Drag and drop your file here
            </h3>
            <input
              type="file"
              id="clound_file"
              hidden
              accept=".csv,.xls,.xlsx"
              onChange={handleFileChange}
            />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">or</p>
            <Button
              text="Browse file"
              onClick={() => document.getElementById("clound_file")?.click()}
              className="mt-3"
            />
          </div>
        </div>
      ) : (
        /* Progress View */
        <div className="p-6 space-y-6">
          <div className={`border-2 ${getBorderColor()} rounded-xl p-4 flex items-start gap-4`}>
            {/* Icon */}
            <div className="shrink-0 w-11 h-11 rounded-full border-2 border-gray-400 dark:border-gray-600 flex items-center justify-center">
              {uploadStatus === "idle" || uploadStatus === "ready" ? (
                <i className="fas fa-file text-primary text-xl"></i>
              ) : uploadStatus === "done" ? (
                <i className="fas fa-check text-green-500 text-xl"></i>
              ) : (
                <i className="fas fa-times text-red-500 text-xl"></i>
              )}
            </div>

            {/* Progress Bar */}
            <div className="flex-1 space-y-2">
              <div className="relative h-4 bg-secondary rounded-full overflow-hidden">
                <div
                  className={`absolute inset-y-0 left-0 ${getProgressBarColor()} transition-all duration-300`}
                  style={{ width: `${progress}%` }}
                />
                <p className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                  {progress}%
                </p>
              </div>

              <div className="flex justify-between text-sm">
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  {truncateText(file.name, 30)}
                </h4>
                <p className="text-gray-600 dark:text-gray-400">
                  {ConvertFileNumberToSize(file.size)}
                </p>
              </div>
            </div>
          </div>

          {/* Error + Retry */}
          {uploadStatus === "failed" && (
            <div className="text-center space-y-3">
              <p className="text-sm">
                <span className="text-red-600 font-medium">Error:</span> Email validation failed
              </p>
              <Button
                text="Retry"
                onClick={() => {
                  setFile(undefined);
                  setUploadStatus("idle");
                  setProgress(0);
                }}
                className="w-full max-w-xs"
              />
            </div>
          )}

          {/* Cancel Button */}
          {uploadStatus === "ready" && (
            <div className="flex justify-center">
              <Button
                text="Cancel"
                onClick={handleCancel}
                className="outline w-full max-w-xs"
              />
            </div>
          )}

          {/* Validating Message */}
          {uploadStatus === "ready" && (
            <p className="text-center text-primary font-medium">
              Validating emails...
            </p>
          )}
        </div>
      )}
    </GeneralModal>
  );
}