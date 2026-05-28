import { AiOutlineCloudUpload } from "react-icons/ai";
import { useAppContext } from "@/context/AppProvider";
import GeneralModal from "@/components/GeneralModal";
import Button from "@/components/Button";
import { truncateText } from "@/helpers";
import { useState } from "react";
import { toast } from "sonner";
import axios from "axios";

interface Props {
  handleClose: () => void;
}

const UploadFile = ({ handleClose }: Props) => {
  const [file, setFile] = useState<File>();
  const [progress, setProgress] = useState<number>(0);
  const [uploadStatus, setUploadStatus] = useState<string>("idle");
  const { userToken } = useAppContext();
  const [cancelTokenSource, setCancelTokenSource] = useState<any>(null);

  const handleUpload = async (files: File | undefined) => {
    if (!files) {
      toast.success("Please select a file.");
      return;
    }

    const formData = new FormData();
    formData.append("cloud", files);
    formData.append("folder", "documents");
    const source = axios.CancelToken.source();
    setCancelTokenSource(source);

    try {
      await axios.post("/clouds/storages", formData, {
        onUploadProgress: (progressEvent) => {
          setUploadStatus("ready");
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
      });

      setUploadStatus("done");
      toast.success("File uploaded successfully");
    } catch (error) {
      console.error("Error uploading file:", error);
      setUploadStatus("failed");
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      handleUpload(selectedFile);
    }
  };

  const handleDrop = async (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const droppedFile = event.dataTransfer.files?.[0];
    if (droppedFile) {
      setFile(droppedFile);
      handleUpload(droppedFile);
    }
  };

  const handleCancel = () => {
    setFile(undefined);
    setUploadStatus("idle");
    if (cancelTokenSource) {
      cancelTokenSource.cancel("Upload canceled by user");
    }
    toast.success("Upload canceled");
  };

  return (
    <GeneralModal
      title="Upload a file"
      subTitle="Upload a file to your cloud storage"
      width="700px"
      height="400px"
      handleClose={handleClose}
    >
      <div className="flex items-center justify-center h-[50vh] border-t border-gray-200 dark:border-gray-700">
        <div className="w-full max-w-xl">
          {file === undefined ? (
            <div
              className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg"
              onDrop={handleDrop}
              onDragOver={(event) => event.preventDefault()}
            >
              <div className="flex items-center justify-center mb-4">
                <AiOutlineCloudUpload className="w-24 h-20 text-gray-600 dark:text-gray-400" />
              </div>
              <div className="flex flex-col items-center justify-center text-center">
                <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                  Drag and drop your file here
                </h3>
                <input
                  type="file"
                  name="file"
                  id="cloud_file"
                  hidden
                  onChange={handleFileChange}
                />
                <p className="my-2 text-sm text-gray-600 dark:text-gray-400">
                  or
                </p>
                <Button
                  text="Browse file"
                  onClick={() => document.getElementById("cloud_file")?.click()}
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div
                className={`flex w-full max-w-[500px] p-4 border-2 border-dashed rounded-lg ${
                  uploadStatus === "ready"
                    ? "border-primary"
                    : uploadStatus === "done"
                    ? "border-green-500"
                    : uploadStatus === "failed"
                    ? "border-red-500"
                    : "border-gray-300 dark:border-gray-600"
                }`}
              >
                <div className="flex items-center justify-center w-10 h-10 border-2 border-gray-400 dark:border-gray-500 rounded-full">
                  {uploadStatus === "idle" || uploadStatus === "ready" ? (
                    <i className="fas fa-file text-primary text-xl" />
                  ) : uploadStatus === "done" ? (
                    <i className="fas fa-check text-green-500 text-xl" />
                  ) : (
                    <i className="fas fa-times text-red-500 text-xl" />
                  )}
                </div>
                <div className="ml-2.5 flex-1">
                  <div className="flex items-center relative w-full h-4 bg-gray-600 dark:bg-gray-700 rounded-lg">
                    <div
                      className={`h-full rounded-lg transition-all duration-300 ${
                        uploadStatus === "done"
                          ? "bg-green-500"
                          : uploadStatus === "failed"
                          ? "bg-red-500"
                          : "bg-primary"
                      }`}
                      style={{ width: `${progress}%` }}
                    />
                    <p className="absolute left-1/2 -translate-x-1/2 text-sm text-gray-900 dark:text-gray-100 font-medium z-10">
                      {progress}%
                    </p>
                  </div>
                  <div className="mt-2 flex justify-between items-center">
                    <h4 className="text-base font-semibold text-gray-900 dark:text-gray-100 normal-case">
                      {truncateText(file.name, 30)}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {(file.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>
                </div>
              </div>
              {uploadStatus === "failed" && (
                <p className="mt-2 text-sm text-red-500 dark:text-red-400">
                  Upload failed! Try again
                </p>
              )}
              <div className="mt-12 w-full flex justify-center">
                {uploadStatus === "done" ? (
                  <Button
                    text="Done"
                    onClick={() => {
                      setUploadStatus("done");
                      setFile(undefined);
                      handleClose();
                    }}
                  />
                ) : (
                  <Button
                    text="Cancel"
                    className="border border-gray-300 dark:border-gray-600 bg-transparent text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700"
                    onClick={handleCancel}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </GeneralModal>
  );
};

export default UploadFile;