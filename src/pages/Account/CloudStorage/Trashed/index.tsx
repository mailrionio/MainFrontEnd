import SkeletonFileGrid from "@/components/SkeletonLoaders/SkeletonFileGrid";
import HeadingEffect from "@/components/TransitionEffects/Heading";
import NoItemFound from "@/components/NoItemFound";
import Portalbar from "@/components/Portalbar";
import { IDocument } from "@/config";
import {
  convertResponseToEntity,
  formatDateAndTime,
  searchData,
  truncateText,
} from "@/helpers";
import {
  useGetAllTrashedDocuments,
  useDeleteDocumentPermanently,
  useRestoreFromTrash,
} from "@/services/cloudStorage/use-cloudStorage";
import { useUtil } from "@/context/UtilProvider";
import { MdOutlineRestore } from "react-icons/md";
import ToolTip from "@/components/ToolTip";
import folder from "../icons/folder.svg";
import image from "../icons/image.svg";
import video from "../icons/video.svg";
import docs from "../icons/docs.svg";
import pdf from "../icons/pdf.svg";
import { useState } from "react";
import { toast } from "sonner";

const Trashed = () => {
  const [document, setDocument] = useState<IDocument | null>(null);
  const { data, isLoading } = useGetAllTrashedDocuments();
  const { searchQuery } = useUtil();
  const [selectedItems, setSelectedItems] = useState<IDocument[]>([]);

  const documents: IDocument[] = convertResponseToEntity<any, IDocument>(
    (data?.message as any) || [],
    ["id", "name", "type", "size", "cloud_url", "created_on"] as any
  );

  const handleSelectItem = (clickedDocument: IDocument) => {
    setSelectedItems((prev) =>
      prev.find((item) => item.id === clickedDocument.id)
        ? prev.filter((item) => item.id !== clickedDocument.id)
        : [...prev, clickedDocument]
    );
  };

  const { mutateAsync, isPending: isDeleting } = useDeleteDocumentPermanently();
  const restoreMutation = useRestoreFromTrash();

  const handleDeletePermanently = async () => {
    if (selectedItems.length === 0) return;
    await Promise.all(selectedItems.map((doc) => mutateAsync(String(doc.id))));
    toast.success("File(s) permanently deleted");
    setSelectedItems([]);
  };

  return (
    <div className="min-h-dvh bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100">
      {document && (
        <div
          className="fixed inset-0 bg-transparent bg-opacity-50 z-40"
          onClick={() => setDocument(null)}
        />
      )}

      <div className="border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-3 h-16">
          <HeadingEffect>
            <h3 className="text-2xl md:text-xl font-medium m-0">
              Recently deleted
            </h3>
          </HeadingEffect>
        </div>
      </div>

      <Portalbar
        selectedItems={selectedItems}
        onDelete={handleDeletePermanently}
        isDeleting={isDeleting}
        deleteText="Delete forever"
        onClearSelection={() => setSelectedItems([])}
      />

      {isLoading ? (
        <SkeletonFileGrid />
      ) : documents.length > 0 ? (
        <div className="max-w-7xl mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {searchData(documents, searchQuery, "name").map((file) => {
            const { id, name, type, created_on, cloud_url } = file;
            const isSelected = selectedItems.some((s) => s.id === id);

            return (
              <div
                key={id}
                className={`relative rounded-lg border ${isSelected
                    ? "border-primary shadow-lg ring-2 ring-primary ring-opacity-50"
                    : "border-gray-300 dark:border-gray-600"
                  } bg-white dark:bg-gray-800 transition-all duration-200 w-full h-52 sm:w-72 md:w-64 lg:w-56 xl:w-64`}
              >
                <div className="flex flex-col h-full">
                  {/* Header */}
                  <div className="flex justify-between items-center p-3 border-b border-gray-200 dark:border-gray-700">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleSelectItem(file)}
                      className="w-4 h-4 text-primary rounded focus:ring-primary"
                    />
                    <div className="flex items-center flex-1 mx-2">
                      <div className="w-5 h-5 mr-2 shrink-0">
                        {type === "pdf" ? (
                          <img src={pdf} alt="PDF" className="w-full h-full" />
                        ) : [
                          "avi",
                          "mp4",
                          "3gp",
                          "gif",
                          "mov",
                          "webm",
                        ].includes(type) ? (
                          <img
                            src={video}
                            alt="Video"
                            className="w-full h-full"
                          />
                        ) : type === "folder" ? (
                          <img
                            src={folder}
                            alt="Folder"
                            className="w-full h-full"
                          />
                        ) : [
                          "img",
                          "jpg",
                          "png",
                          "jpeg",
                          "svg",
                          "gif",
                          "webp",
                        ].includes(type) ? (
                          <img
                            src={image}
                            alt="Image"
                            className="w-full h-full"
                          />
                        ) : ["docx", "xls", "xlsx"].includes(type) ? (
                          <img src={docs} alt="Doc" className="w-full h-full" />
                        ) : null}
                      </div>
                      <h3 className="text-sm font-medium truncate">
                        {truncateText(name, 20)}
                      </h3>
                    </div>
                    <ToolTip
                      content="Click to recover this file"
                      position="top"
                    >
                      <button
                        onClick={async (e) => {
                          e.stopPropagation();
                          await restoreMutation.mutateAsync(String(file.id));
                          toast.success("File restored successfully");
                        }}
                        className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <MdOutlineRestore className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      </button>
                    </ToolTip>
                  </div>

                  {/* Content Preview */}
                  <div className="flex-1 p-4 flex items-center justify-center overflow-hidden bg-gray-50 dark:bg-gray-700">
                    {type === "pdf" ? (
                      <img src={pdf} alt="PDF" className="w-16 h-16" />
                    ) : ["avi", "mp4", "3gp", "gif", "mov", "webm"].includes(
                      type
                    ) ? (
                      <img src={video} alt="Video" className="w-16 h-16" />
                    ) : type === "folder" ? (
                      <img src={folder} alt="Folder" className="w-16 h-16" />
                    ) : [
                      "img",
                      "jpg",
                      "png",
                      "jpeg",
                      "svg",
                      "gif",
                      "webp",
                    ].includes(type) ? (
                      <img
                        src={cloud_url}
                        alt={name}
                        className="max-w-full max-h-full object-contain"
                      />
                    ) : ["docx", "xls", "xlsx"].includes(type) ? (
                      <img src={docs} alt="Doc" className="w-16 h-16" />
                    ) : null}
                  </div>

                  {/* Footer */}
                  <div className="p-3 border-t border-gray-200 dark:border-gray-700 text-left">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      created on{" "}
                      <span className="font-medium">
                        {formatDateAndTime(created_on)?.date}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <NoItemFound content="Documents you have deleted will appear here." />
      )}
    </div>
  );
};

export default Trashed;
