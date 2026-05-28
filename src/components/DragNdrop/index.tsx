import { AiOutlineCheckCircle, AiOutlineCloudUpload } from "react-icons/ai";
import React, { useEffect, useState } from "react";
import { MdClear, MdClose } from "react-icons/md";

interface IDragNdropProps {
  onFilesSelected: (files: File[]) => void;
  width?: string;
  height?: string;
  accept?: string;
}

const DragNdrop: React.FC<IDragNdropProps> = ({
  onFilesSelected,
  width,
  height,
  accept,
}) => {
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files;
    if (selectedFiles && selectedFiles.length > 0) {
      const newFiles = Array.from(selectedFiles);
      setFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const droppedFiles = event.dataTransfer.files;
    if (droppedFiles.length > 0) {
      const newFiles = Array.from(droppedFiles);
      setFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  useEffect(() => {
    onFilesSelected(files);
  }, [files, onFilesSelected]);

  return (
    <section
      className="rounded-lg border border-gray-300 bg-white"
      style={{ width, height }}
    >
      <div
        className={`
          border-2 border-dashed rounded-lg p-3 flex flex-col items-center justify-center cursor-pointer transition-colors
          ${files.length > 0 ? "border-drag-active" : "border-drag-border"}
          ${files.length > 0 ? "bg-green-50" : "bg-file-bg"}
        `}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        {/* Upload Info */}
        <div className="flex items-center mb-4">
          <AiOutlineCloudUpload className="text-4xl mr-4 text-gray-600" />
          <div>
            <p className="text-base font-semibold">Drag and drop your files here</p>
            <p className="text-sm text-gray-600">
              Limit 15MB per file. Supported files:{" "}
              <span className="font-bold uppercase">{accept}</span>
            </p>
          </div>
        </div>

        <input
          type="file"
          hidden
          id="browse"
          onChange={handleFileChange}
          accept={accept}
          multiple
        />
        <p className="text-sm text-gray-500 mb-2">OR</p>
        <label
          htmlFor="browse"
          className={`flex items-center justify-center px-4 py-2 border rounded-lg bg-primary text-white font-medium cursor-pointer hover:bg-transparent hover:text-primary hover:border-primary transition-colors`}
        >
          Browse files
        </label>

        {/* File List */}
        {files.length > 0 && (
          <div className="w-full mt-4">
            <div className="max-h-[30vh] overflow-y-auto w-full">
              {files.map((file, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center p-2 mb-2 border border-file-border rounded-lg bg-white"
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">{file.name}</p>
                  </div>
                  <div
                    className="cursor-pointer text-gray-500 hover:text-delete-hover transition-colors"
                    onClick={() => handleRemoveFile(index)}
                  >
                    <MdClear className="text-lg" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Success Message */}
        {files.length > 0 && (
          <div className="flex items-center mt-4 text-drag-active">
            <AiOutlineCheckCircle className="mr-1 text-xl" />
            <p className="text-sm font-bold">{files.length} file(s) selected</p>
          </div>
        )}
      </div>
    </section>
  );
};

export const SelectSingleFile: React.FC<{
  onFileSelected: (file: File) => void;
  accept: string;
}> = ({ onFileSelected, accept }) => {
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0];
    if (selected) setFile(selected);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const dropped = event.dataTransfer.files[0];
    if (dropped) setFile(dropped);
  };

  useEffect(() => {
    if (file) onFileSelected(file);
  }, [file, onFileSelected]);

  return (
    <section className="rounded-lg border border-gray-300 dark:border-gray-600 ">
      <div
        className={`
          border-2 border-dashed border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 rounded-lg p-3 flex flex-col items-center justify-center
          cursor-pointer transition-colors h-full
          ${file ? "border-drag-active bg-green-50" : "border-drag-border bg-file-bg"}
        `}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        {file ? (
          <div className="w-full h-full">
            <div className="h-full overflow-y-auto">
              <div className="flex justify-between items-center p-2 border border-gray-500 dark:border-gray-300 rounded-lg">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-300">{file.name}</p>
                </div>
                <div
                  className="text-red-500 cursor-pointer font-bold"
                  onClick={() => setFile(null)}
                >
                  <MdClose />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center mb-4">
              <AiOutlineCloudUpload className="text-4xl mr-4 text-gray-600" />
              <div>
                <p className="text-base font-semibold">Drag and drop your file here</p>
                <p className="text-sm text-gray-600">
                  Limit 15MB per file. Supported file:{" "}
                  <span className="font-bold uppercase">{accept}</span>
                </p>
              </div>
            </div>
            <input
              type="file"
              hidden
              id="select_single"
              onChange={handleFileChange}
              accept={accept}
            />
            <p className="text-sm text-gray-500 mb-2">OR</p>
            <label
              htmlFor="select_single"
              className={`
                flex items-center justify-center px-4 py-2 border rounded-lg
                bg-primary text-white font-medium cursor-pointer
                hover:bg-transparent hover:text-primary hover:border-primary
                transition-colors
              `}
            >
              Browse file
            </label>
          </>
        )}
      </div>
    </section>
  );
};

export default DragNdrop;