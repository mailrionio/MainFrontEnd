import SkeletonSubdomain from "@/components/SkeletonLoaders/SkeletonSubdomain";
import { MdEdit, MdDelete, MdOpenInNew, MdArrowBack } from "react-icons/md";
import DeleteConfirmation from "@/components/DeleteConfirmation";
import usePageMetadata from "@/components/UsePageMetadata";
import React, { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "@/context/AppProvider";
import {
  useGetUserSubdomains,
  useDeleteSubdomain,
} from "@/services/subdomain/use-subdomain";
import Button from "@/components/Button";

const Subdomains: React.FC = () => {
  const navigate = useNavigate();
  const { userToken } = useUser();
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    subdomain: string;
    pageId: string;
  }>({ isOpen: false, subdomain: "", pageId: "" });
  const { data: subdomains, isLoading } = useGetUserSubdomains();
  const { mutateAsync: deleteSubdomain, isPending: isDeleting } =
    useDeleteSubdomain();

  usePageMetadata({
    title: "My Subdomains | Mailrion",
    description: "Manage all your published pages and subdomains",
  });

  const handleDelete = React.useCallback(async () => {
    if (!deleteModal.subdomain) return;
    await deleteSubdomain(deleteModal.subdomain);
    setDeleteModal({ isOpen: false, subdomain: "", pageId: "" });
    // The useDeleteSubdomain mutation will handle invalidation on success, so no manual refetch is needed
  }, [deleteModal.subdomain, deleteSubdomain]);

  const handleUpdate = useCallback(
    (pageId: string) => {
      navigate(`/editor/page/${pageId}`);
    },
    [navigate]
  );

  const handleVisit = useCallback((subdomain: string) => {
    const url = `https://${subdomain}.mailrion.net`;
    window.open(url, "_blank");
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (!userToken) {
    return (
      <div className="min-h-dvh bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-gray-600 dark:text-gray-400 font-medium text-xl sm:text-2xl">
            Please log in to view your subdomains
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100dvh-80px)] bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 mt-20 px-4 sm:px-6 lg:px-8 py-8 overflow-auto">
      <div className="max-w-7xl mx-auto text-gray-900 dark:text-gray-100">
        <div className="relative bg-gradient-to-r from-primary to-primary-dark text-white text-center p-4 md:p-6">
          <button
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="absolute left-1 sm:left-4 top-1 sm:top-1/2 sm:-translate-y-1/2 cursor-pointer bg-transparent border-none text-white p-1.5 rounded-md hover:bg-white/20 focus:outline-2 focus:outline-white"
          >
            <MdArrowBack size={24} />
          </button>
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              My Subdomains
            </h1>
            <p className="text-base opacity-90">
              Manage all your published pages and subdomains
            </p>
          </div>
        </div>

        <div className="mx-auto py-6">
          {isLoading ? (
            <SkeletonSubdomain />
          ) : subdomains && subdomains?.subdomain?.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {subdomains.subdomain.map((item: any) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex-wrap flex items-center justify-between mb-5 border-b border-gray-100 dark:border-gray-600 pb-4 gap-2">
                    <h3 className="w-fit text-xl font-semibold text-gray-900 dark:text-gray-100">
                      {item.attributes.subdomain}
                    </h3>
                    <div className="w-fit flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 rounded-full text-sm font-medium">
                      <span className="w-2 h-2 rounded-full bg-green-600"></span>{" "}
                      Active
                    </div>
                  </div>

                  <div className="mb-6 space-y-2">
                    <div className="flex-wrap flex justify-between items-center border-b border-gray-100 dark:border-gray-600 py-2">
                      <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        URL:
                      </span>
                      <a
                        href={`https://${item.attributes.subdomain}.mailrion.net`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-[var(--primary)] hover:text-[var(--primary-dark)] font-medium"
                      >
                        {item.attributes.subdomain}.mailrion.net
                        <MdOpenInNew size={16} className="opacity-70" />
                      </a>
                    </div>

                    <div className="flex-wrap flex justify-between border-b border-gray-100 dark:border-gray-600 py-2">
                      <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Created:
                      </span>
                      <span className="text-sm">
                        {formatDate(item.attributes.createdDate)}
                      </span>
                    </div>

                    <div className="flex-wrap flex justify-between py-2">
                      <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Updated:
                      </span>
                      <span className="text-sm">
                        {formatDate(item.attributes.updatedDate)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    <Button
                      size="small"
                      text="Visit"
                      onClick={() => handleVisit(item.attributes.subdomain)}
                      icon={<MdOpenInNew size={16} />}
                    />
                    <Button
                      size="small"
                      text="Edit"
                      onClick={() => handleUpdate(item.attributes.pageId)}
                      icon={<MdEdit size={16} />}
                    />
                    <Button
                      variant="danger"
                      size="small"
                      text="Delete"
                      onClick={() =>
                        setDeleteModal({
                          isOpen: true,
                          subdomain: item.attributes.subdomain,
                          pageId: item.attributes.pageId,
                        })
                      }
                      icon={<MdDelete size={16} />}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-gray-500 dark:text-gray-400 mb-6 flex justify-center">
                <MdOpenInNew size={48} />
              </div>
              <h3 className="text-2xl font-semibold mb-4">No subdomains yet</h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto text-base leading-relaxed">
                You haven't published any pages yet. Start by creating and
                publishing a page.
              </p>
            </div>
          )}
        </div>

        {deleteModal.isOpen && (
          <DeleteConfirmation
            title="Delete Subdomain"
            content={`Are you sure you want to delete "${deleteModal.subdomain}.mailrion.net"? This action cannot be undone.`}
            width="450px"
            height="250px"
            isLoading={isDeleting}
            handleClose={() =>
              setDeleteModal({ isOpen: false, subdomain: "", pageId: "" })
            }
            actionBtnClick={handleDelete}
          />
        )}
      </div>
    </div>
  );
};

export default Subdomains;
