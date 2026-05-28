import SkeletonFileGrid from "@/components/SkeletonLoaders/SkeletonFileGrid";
import HeadingEffect from "@/components/TransitionEffects/Heading";
import GeneralModal from "@/components/GeneralModal";
import { useEffect, useMemo, useState } from "react";
import NoItemFound from "@/components/NoItemFound";
import moreIcon from "@/assets/moreIcon.svg";
import ToolTip from "@/components/ToolTip";
import {
  useGetAllDocuments,
  useMoveDocumentToTrash,
} from "@/services/cloudStorage/use-cloudStorage";
import Portalbar from "@/components/Portalbar";
import { useUtil } from "@/context/UtilProvider";
import { FaPlayCircle } from "react-icons/fa";
import folder from "../icons/folder.svg";
import image from "../icons/image.svg";
import video from "../icons/video.svg";
import { IDocument } from "@/config";
import docs from "../icons/docs.svg";
import pdf from "../icons/pdf.svg";
import "../storage.scss";
import {
  formatDateAndTime,
  getFileTypeFromURL,
  handleCopy,
  searchData,
  truncateText,
  useQueryParams,
} from "@/helpers";

const AllFiles = () => {
  const docURL = useQueryParams("modal-id");
  const docName = useQueryParams("name");
  const fileType = getFileTypeFromURL(docURL as string);
  const [document, setDocument] = useState<IDocument | null>(null);
  const { data, isLoading } = useGetAllDocuments();
  const documents = useMemo<IDocument[]>(
    () =>
      data?.message?.map((doc: any) => ({
        id: doc.id,
        name: doc.attributes.name,
        type: doc.attributes.type,
        size: doc.attributes.size,
        cloud_url: doc.attributes.cloud_url,
        created_on: doc.attributes.date_created,
      })) || [],
    [data]
  );
  const { searchQuery } = useUtil();
  const [selectedItems, setSelectedItems] = useState<IDocument[]>([]);
  const [showPlayVidModal, setShowPlayVidModal] = useState(false);
  const [queries, setQueries] = useState<{
    docURL: string;
    docName: string;
  }>(
    {} as {
      docURL: string;
      docName: string;
    }
  );

  const { mutateAsync, isPending: isDeleting } = useMoveDocumentToTrash();

  const toggleMoreOptions = (clickedDocument: IDocument) => {
    setDocument((prevDocument) =>
      prevDocument?.id === clickedDocument.id ? null : clickedDocument
    );
  };

  const handleSelectItem = (clickedDocument: IDocument) => {
    if (selectedItems.find((item) => item.id === clickedDocument.id)) {
      setSelectedItems((prevItems) =>
        prevItems.filter((item) => item.id !== clickedDocument.id)
      );
    } else {
      setSelectedItems((prevItems) => [...prevItems, clickedDocument]);
    }
  };

  const handleDownload = () => {
    window.open(document?.cloud_url as string, "_blank");
  };

  const handleMoveToTrash = async () => {
    if (selectedItems.length === 0) return;
    await Promise.all(selectedItems.map((d) => mutateAsync(String(d.id))));
    setSelectedItems([]);
  };

  useEffect(() => {
    setQueries({
      docURL: docURL as string,
      docName: docName as string,
    });
    if (docURL !== null && docName !== null) {
      setShowPlayVidModal(true);
    }
  }, [docName, docURL]);

  function PlayModal() {
    return (
      <GeneralModal
        width="800px"
        height="600px"
        title={queries?.docName as string}
        // subTitle={truncateText(playViDetails.description, 151)}
        handleClose={() => {
          window.history.replaceState(null, "", "/cloud-storage");
          setShowPlayVidModal(false);
        }}
      >
        {fileType === "image" ? (
          <div className="image-preview w-full h-full flex items-center justify-center">
            <img
              src={queries.docURL}
              alt={queries.docName}
              className="max-w-full h-full object-contain block"
            />
          </div>
        ) : fileType === "video" ? (
          <div className="video-preview w-full h-full">
            {queries.docURL.includes("youtube.com") ||
            queries.docURL.includes("youtu.be") ? (
              <iframe
                src={queries.docURL}
                title="Video player"
                className="w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                src={queries.docURL}
                className="w-full h-full mt-2"
                controls
                autoPlay
              />
            )}
          </div>
        ) : null}
      </GeneralModal>
    );
  }

  function ToggleMoreActions() {
    return (
      <div className="absolute top-8 left-10 z-50 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 w-40 text-sm">
        <button
          className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
          onClick={() =>
            handleCopy(
              `${window.location.origin}/cloud-storage?modal-id=${document?.cloud_url}&name=${document?.name}`
            )
          }
        >
          Share
        </button>
        <button
          className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
          onClick={() => handleCopy(document?.cloud_url as string)}
        >
          Copy link
        </button>
        <button
          className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
          onClick={handleDownload}
        >
          Download
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100">
      {document && (
        <div
          className="fixed inset-0 bg-transparent bg-opacity-50 z-40"
          onClick={() => setDocument(null)}
        />
      )}
      {showPlayVidModal && <PlayModal />}

      <div className="border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-3 h-16">
          <HeadingEffect>
            <h3 className="text-2xl md:text-xl font-medium m-0">All Files</h3>
          </HeadingEffect>
        </div>
      </div>

      <Portalbar
        selectedItems={selectedItems}
        onDelete={handleMoveToTrash}
        isDeleting={isDeleting}
        deleteText="Move to trash"
        onClearSelection={() => setSelectedItems([])}
      />

      {isLoading ? (
        <SkeletonFileGrid />
      ) : documents.length > 0 ? (
        <div className="max-w-7xl mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 overflow-x-hidden">
          {searchData(documents, searchQuery, "name").map((file) => {
            const { id, name, type, created_on, cloud_url } = file;
            const isSelected = selectedItems.some((s) => s.id === id);

            return (
              <div
                key={id}
                className={`relative rounded-lg border ${
                  isSelected
                    ? "border-primary shadow-lg ring-2 ring-primary ring-opacity-50"
                    : "border-gray-300 dark:border-gray-600"
                } bg-white dark:bg-gray-800 transition-all duration-200 w-full h-52`}
              >
                {document?.id === id && <ToggleMoreActions />}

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
                        {truncateText(name, 28)}
                      </h3>
                    </div>
                    <ToolTip content="More options" position="top">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleMoreOptions(file);
                        }}
                        className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                      >
                        <img src={moreIcon} alt="More" className="w-5 h-5" />
                      </button>
                    </ToolTip>
                  </div>

                  {/* Content Preview */}
                  <div className="flex-1 p-4 flex items-center justify-center overflow-hidden bg-gray-50 dark:bg-gray-700">
                    {type === "pdf" ? (
                      <object
                        data={cloud_url}
                        type="application/pdf"
                        className="w-full h-full"
                      >
                        <p className="text-xs text-gray-500">
                          PDF Preview Not Available
                        </p>
                      </object>
                    ) : ["avi", "mp4", "3gp", "gif", "mov", "webm"].includes(
                        type
                      ) ? (
                      <div className="relative w-full h-full">
                        <FaPlayCircle
                          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-5xl z-10 cursor-pointer drop-shadow-lg"
                          onClick={() => {
                            setQueries({
                              docURL: cloud_url,
                              docName: name,
                            });
                            setShowPlayVidModal(true);
                            window.history.replaceState(
                              null,
                              "",
                              `/cloud-storage?modal-id=${cloud_url}&name=${name}`
                            );
                          }}
                        />
                        <video
                          src={cloud_url}
                          className="w-full h-full object-contain"
                        />
                      </div>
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
                        className="max-w-full max-h-full object-contain cursor-pointer"
                        onClick={() => {
                          setShowPlayVidModal(true);
                          window.history.replaceState(
                            null,
                            "",
                            `/cloud-storage?modal-id=${cloud_url}&name=${name}`
                          );
                        }}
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
        <NoItemFound content="Files in your storage bucket will appear here." />
      )}
    </div>
  );
};

export default AllFiles;
