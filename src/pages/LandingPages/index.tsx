import ImageWithFallback from "@/components/ImageWithFallback/ImageWithFallback";
import { useGetAllLandingPages } from "@/services/landingPage/use-landingPage";
import SkeletonPage from "@/components/SkeletonLoaders/SkeletonPage";
import SkeletonTable from "@/components/SkeletonLoaders/SkeletonTable";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { useGetUserSubdomains } from "@/services/subdomain/use-subdomain";
import { IPages } from "@/services/landingPage/landingPage-interfaces";
import { MdOutlineEdit, MdPublishedWithChanges } from "react-icons/md";
import { formatDate, getTimeOfDay, truncateText } from "@/helpers";
import HeadingEffect from "@/components/TransitionEffects/Heading";
import DesignWebsiteOptions from "@/components/DesignWebsiteOptions";
import usePageMetadata from "@/components/UsePageMetadata";
import CustomPagination from "@/components/CustomPagination";
import { useLocation, useNavigate } from "react-router-dom";
import { contentHTML } from "@/helpers/content.helper";
import { FaThList, FaTrashAlt } from "react-icons/fa";
import CreateLandingPage from "./CreateLandingPage";
import DeleteLandingPage from "./DeleteLandingPage";
import PublishModal from "@/components/PublishModal";
import { IoGridOutline } from "react-icons/io5";
import { HiOutlineEye } from "react-icons/hi";
import { LandscapePlaceholder } from "@/assets";
import { useUser } from "@/context/AppProvider";
import Button from "@/components/Button";
import {
  dbOptions,
  IndexedDBCrud,
  IPageIndexedDB,
} from "@/helpers/indexedbd.helper";
import { cn } from "@/helpers/utils";
import NoItemFound from "@/components/NoItemFound";
import { getLandingPageTemplateAPI } from "@/services/landingPage/landingPage-api";

// Types
interface ModalState {
  create: boolean;
  edit: boolean;
  delete: boolean;
}

interface IPublishedInfo {
  published: boolean;
  url?: string;
}

// Memoized Components
const PageCard = ({
  data,
  onView,
  onEdit,
  onDelete,
  publishedInfo,
  onPublish,
  onUpdatePublish,
  isPublishing,
}: {
  data: IPages;
  onView: (pageId: string, userId: string) => void;
  onEdit: (page: IPages) => void;
  onDelete: (page: IPages) => void;
  publishedInfo?: { published: boolean; url?: string };
  onPublish: (page: IPages) => void;
  onUpdatePublish: (url: string) => void;
  isPublishing: boolean;
}) => {
  return (
    <li className="w-full bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl p-4 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl group">
        <ImageWithFallback
          src={data.screenshot?.src || LandscapePlaceholder}
          alt={data.pageName}
          fallbackSrc={LandscapePlaceholder}
          className="h-full w-full object-fill bg-gray-100 dark:bg-gray-800 pointer-events-none"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 dark:bg-gray-900/95 translate-y-[250px] group-hover:translate-y-0 transition-transform duration-200" />

        {/* Buttons */}
        <div className="absolute inset-x-0 top-1/2 z-10 p-4 mx-auto grid w-full grid-cols-2 gap-x-8 gap-y-3 transform translate-y-[250px] group-hover:-translate-y-1/2 transition-transform duration-200">
          <button
            onClick={() => onView(data.pageId, data.userId)}
            className="border border-primary text-primary hover:bg-primary hover:text-white cursor-pointer rounded-full text-sm font-medium py-2 px-6 transition-colors"
          >
            View
          </button>

          <button
            onClick={() => onEdit(data)}
            className="border border-primary text-primary hover:bg-primary hover:text-white cursor-pointer rounded-full text-sm font-medium py-2 px-6 transition-colors"
          >
            Edit
          </button>

          {!publishedInfo?.published && (
            <button
              onClick={() => onPublish(data)}
              disabled={isPublishing}
              className={`rounded-full text-sm font-medium py-2 border transition-colors cursor-pointer px-6 ${
                isPublishing
                  ? "bg-gray-300 border-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-primary border-primary text-white hover:bg-primary-dark"
              }`}
            >
              {isPublishing ? "Publishing..." : "Publish"}
            </button>
          )}

          <button
            onClick={() => onDelete(data)}
            className="bg-primary border border-primary text-white cursor-pointer rounded-full text-sm font-medium py-2 px-6 hover:bg-primary-dark transition-colors"
          >
            Delete
          </button>
        </div>
      </div>

      <h4 className="m-2 text-base font-medium">
        {truncateText(data.pageName, 28)}
      </h4>
      <p className="m-2 text-xs opacity-60">
        Opened {formatDate(data.updatedDate)}
      </p>
    </li>
  );
};

const PageCardMemoized = memo(PageCard);

const PageTable = ({
  index,
  data,
  onView,
  onEdit,
  onDelete,
  publishedInfo,
  onPublish,
  isPublishing,
}: {
  index: number;
  data: IPages;
  onView: (pageId: string, userId: string) => void;
  onEdit: (page: IPages) => void;
  onDelete: (page: IPages) => void;
  publishedInfo?: { published: boolean; url?: string };
  onPublish: (page: IPages) => void;
  isPublishing: boolean;
}) => {
  return (
    <tr
      className={cn(
        "hover:bg-gray-50 dark:hover:bg-gray-900/95 rounded-sm",
        index % 2 === 0 && "bg-gray-300 dark:bg-gray-700"
      )}
    >
      <td className="p-3 text-sm">{data.pageName}</td>
      <td className="p-3 text-sm">{formatDate(data.createdDate)}</td>
      <td className="p-3 text-sm">{formatDate(data.updatedDate)}</td>
      <td className="p-3 text-sm">
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => onView(data.pageId, data.userId)}
            className="flex items-center cursor-pointer gap-1 px-3 py-1 rounded-xl text-xs font-medium border border-green-500 hover:text-white text-green-500 hover:bg-green-600 transition-colors"
          >
            <HiOutlineEye /> <span>View</span>
          </button>

          <button
            onClick={() => onEdit(data)}
            className="flex items-center cursor-pointer gap-1 px-3 py-1 rounded-xl text-xs font-medium border border-indigo-600 hover:text-white text-indigo-600 hover:bg-indigo-600 transition-colors"
          >
            <MdOutlineEdit /> <span>Edit</span>
          </button>

          {!publishedInfo?.published && (
            <button
              disabled={isPublishing}
              onClick={() => onPublish(data)}
              className={`flex items-center cursor-pointer gap-1 px-3 py-1 rounded-xl text-xs font-medium transition-colors border ${
                isPublishing
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "border-blue-600 hover:text-white text-blue-600 hover:bg-blue-600"
              }`}
            >
              <MdPublishedWithChanges />{" "}
              <span>{isPublishing ? "Publishing..." : "Publish"}</span>
            </button>
          )}

          <button
            onClick={() => onDelete(data)}
            className="flex items-center cursor-pointer gap-1 px-3 py-1 rounded-xl text-xs font-medium border border-red-600 hover:text-white text-red-600 hover:bg-red-600 transition-colors"
          >
            <FaTrashAlt /> <span>Delete</span>
          </button>
        </div>
      </td>
    </tr>
  );
};

const PageTableMemoized = memo(PageTable);

const LandingPages = () => {
  const [openModal, setOpenModal] = useState<ModalState>({
    create: false,
    edit: false,
    delete: false,
  });
  const [activeOrgId, setActiveOrgId] = useState<string>("");
  const [page, setPage] = useState<IPages>();
  const [pageDataDB, setPageDataDB] = useState<IPageIndexedDB[]>([]);
  const [cardView, setCardView] = useState<boolean>(() => {
    const saved = localStorage.getItem("cardView");
    return saved !== null ? JSON.parse(saved) : true;
  });
  const [publishModal, setPublishModal] = useState<{
    open: boolean;
    page?: IPages;
  }>({ open: false });
  const [isPublishing, setIsPublishing] = useState<string | null>(null);
  const [publishedPages, setPublishedPages] = useState<
    Record<string, { published: boolean; url?: string }>
  >({});
  const [currentPage, setCurrentPage] = useState<number>(1);
  const { data: pageData, isLoading } = useGetAllLandingPages(currentPage);
  const { data: subdomainsData } = useGetUserSubdomains();

  // Hooks
  const { user } = useUser();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const pageDB = useMemo(
    () => new IndexedDBCrud<IPageIndexedDB>(dbOptions),
    []
  );

  // Derived state
  const { edit: isEdit, create: isCreate, delete: isDelete } = openModal;
  const timeOfDay = useMemo(() => getTimeOfDay(), []);

  // Page metadata
  usePageMetadata({
    title: "Landing Pages",
    description: "Create and mange landing pages by simply drag and drop",
  });

  // Handlers
  const handlePageChange = useCallback(
    (newPage: number) => {
      setCurrentPage(newPage);
      navigate(`/pages/${newPage}`);
    },
    [navigate]
  );

  const toggleModal = useCallback((name: keyof ModalState) => {
    setOpenModal((prev) => ({ ...prev, [name]: !prev[name] }));
  }, []);

  const handleOnEdit = useCallback((page: IPages) => {
    setPage(page);
    setOpenModal((prev) => ({ ...prev, edit: true }));
    localStorage.setItem("initialized", "false");
    localStorage.setItem("pageName", page.pageName);
  }, []);

  const handleOnDelete = useCallback(
    (page: IPages) => {
      setPage(page);
      toggleModal("delete");
    },
    [toggleModal]
  );

  const handleOnClose = useCallback(() => {
    setOpenModal((prev) => ({ ...prev, edit: false, create: false }));
  }, []);

  const viewPage = useCallback(
    async (pageId: string, userId: string, publishData?: IPublishedInfo) => {
      // The the subdomain path if its published
      if (publishData && publishData.published) {
        window.open(publishData.url, "_blank");
        return;
      }

      // Fetch page online
      try {
        const res = await getLandingPageTemplateAPI(pageId);
        const attributes = res.data.attributes;
        const content = contentHTML({
          html: attributes.content?.html || "",
          css: attributes.content?.css || "",
          showIcon: true,
          showScripts: true,
          showTailwindScript: true,
          canvasData: attributes.canvasData,
        });
        const newWindow = window.open("", "_blank");
        if (newWindow) {
          newWindow.document.write(content);
          newWindow.document.close();
        } else {
          alert("Popup blocked! Please allow popups for this page!");
        }
      } catch (e) {
        alert("Could not load page data from server.");
      }
    },
    []
  );

  const handlePublish = (page: IPages) => {
    navigate(`/editor/page/${page.pageId}?publishModal=1`);
  };

  const handleUpdatePublish = (url: string) => {
    window.open(url, "_blank");
  };

  useEffect(() => {
    const pageFromUrl = parseInt(pathname.split("/").pop() || "1", 10);
    if (isNaN(pageFromUrl)) {
      navigate("/pages/1");
    } else {
      setCurrentPage(pageFromUrl);
    }
  }, [pathname, navigate]);

  useEffect(() => {
    const getPages = async () => {
      const pageData = await pageDB.getAll();
      setPageDataDB(pageData);
    };
    getPages();
  }, [pageDB]);

  useEffect(() => {
    if (subdomainsData && subdomainsData.subdomain) {
      const map: Record<string, { published: boolean; url?: string }> = {};
      subdomainsData.subdomain.forEach((item) => {
        if (item.attributes.pageId) {
          map[item.attributes.pageId] = {
            published: true,
            url: `https://${item.attributes.subdomain}.mailrion.net`,
          };
        }
      });

      setPublishedPages(map);
    }
  }, [subdomainsData]);

  useEffect(() => {
    localStorage.setItem("cardView", JSON.stringify(cardView));
  }, [cardView]);

  return (
    <div className="h-[calc(100dvh-80px)] mt-20 px-4 sm:px-6 lg:px-8 py-8 overflow-auto bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      <div className="relative max-w-7xl mx-auto">
        {activeOrgId !== "" && (
          <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setActiveOrgId("")}
          />
        )}

        {isCreate || isEdit ? (
          <CreateLandingPage
            page={page}
            isEdit={isEdit}
            handleClose={handleOnClose}
          />
        ) : null}

        {isDelete && (
          <DeleteLandingPage
            page={page}
            handleClose={() => toggleModal("delete")}
          />
        )}

        {publishModal.open && publishModal.page && (
          <PublishModal
            isOpen={publishModal.open}
            onClose={() => setPublishModal({ open: false })}
            pageId={publishModal.page.pageId}
          />
        )}

        <div>
          <div className="flex justify-between items-center flex-wrap gap-2">
            {/* Title */}
            <div className="text-gray-500 dark:text-gray-400">
              <div className="leading-snug tracking-wide">
                Good {timeOfDay} 👋
                <HeadingEffect>
                  <h1 className="text-3xl font-medium text-gray-800 dark:text-gray-100 inline">
                    {user.name}
                  </h1>
                </HeadingEffect>
              </div>
            </div>

            {/* Navigation Section */}
            <div>
              <div className="flex items-center gap-2 bg-primary/10 dark:bg-gray-900 p-1.5 rounded-2xl">
                <button
                  onClick={() => navigate("/pages")}
                  className="text-sm sm:text-base px-6 py-3 font-medium cursor-pointer text-gray-50 dark:text-gray-200 transition-colors duration-200 rounded-2xl bg-primary dark:bg-gray-700"
                >
                  Landing Pages
                </button>
                <button
                  onClick={() => navigate("/organizations")}
                  className="text-sm sm:text-base px-6 py-3 font-medium cursor-pointer text-gray-500 transition-colors duration-200 rounded-2xl hover:bg-primary/15 dark:hover:bg-gray-800"
                >
                  Organizations
                </button>
              </div>
            </div>
          </div>

          {/* Count + Controls */}
          <div className="flex justify-between items-center mt-4 py-3 flex-wrap gap-4">
            <div>
              <span className="flex items-center">
                <h2 className="text-2xl font-semibold mr-2">Landing Pages</h2>
                {pageData?.meta.total && (
                  <span className="flex w-6 h-6 items-center justify-center rounded-full bg-primary text-white dark:text-gray-900 text-xs font-semibold">
                    {pageData.meta.total}
                  </span>
                )}
              </span>
              <p className="text-base text-gray-600 dark:text-gray-300 mt-2">
                Create and manage landing pages by simply drag and drop
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                plusIcon
                size="small"
                text={"Create Page"}
                onClick={() => toggleModal("create")}
              />
              <Button
                size="small"
                text={"My Subdomains"}
                onClick={() => navigate("/subdomains")}
              />

              <span className="text-gray-600 dark:text-gray-300">
                {cardView ? (
                  <IoGridOutline
                    fontSize={24}
                    className="cursor-pointer hover:text-primary transition-colors"
                    onClick={() => setCardView((prev) => !prev)}
                  />
                ) : (
                  <FaThList
                    fontSize={24}
                    className="cursor-pointer hover:text-primary transition-colors"
                    onClick={() => setCardView((prev) => !prev)}
                  />
                )}
              </span>
            </div>
          </div>

          {/* Table View */}
          {!cardView ? (
            isLoading ? (
              <div className="mt-6">
                <SkeletonTable rows={6} columns={4} />
              </div>
            ) : (
              <div className="relative overflow-x-auto rounded-lg">
                {pageData?.data && pageData?.data.length > 0 ? (
                  <table className="w-full border-collapse mt-6 shadow-sm">
                    <thead className="bg-gray-100 dark:bg-gray-800">
                      <tr>
                        <th className="p-3 text-left font-semibold text-gray-700 dark:text-gray-200">
                          Page Name
                        </th>
                        <th className="p-3 text-left font-semibold text-gray-700 dark:text-gray-200">
                          Created Date
                        </th>
                        <th className="p-3 text-left font-semibold text-gray-700 dark:text-gray-200">
                          Updated Date
                        </th>
                        <th className="p-3 text-left font-semibold text-gray-700 dark:text-gray-200">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {pageData?.data?.map((data, index) => (
                        <PageTableMemoized
                          key={index}
                          index={index}
                          data={{
                            userId: data.attributes.userId,
                            pageId: data.id,
                            pageName: data.attributes.pageName,
                            screenshot: data.attributes.screenshot,
                            createdDate: data.attributes.createdDate,
                            updatedDate: data.attributes.updatedDate,
                          }}
                          onView={() =>
                            viewPage(
                              data.id,
                              data.attributes.userId,
                              publishedPages[data.id]
                            )
                          }
                          onEdit={handleOnEdit}
                          onDelete={handleOnDelete}
                          publishedInfo={publishedPages[data.id]}
                          onPublish={handlePublish}
                          isPublishing={isPublishing === data.id}
                        />
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div>
                    <NoItemFound content="Landing Page not found" />
                  </div>
                )}
              </div>
            )
          ) : isLoading ? (
            <SkeletonPage className="mt-8" count={8} />
          ) : (
            <ul className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-6">
              {pageData?.data && pageData?.data.length > 0 ? (
                pageData?.data?.map((data, index) => (
                  <PageCardMemoized
                    key={index}
                    data={{
                      userId: data.attributes.userId,
                      pageId: data.id,
                      pageName: data.attributes.pageName,
                      screenshot: data.attributes.screenshot,
                      createdDate: data.attributes.createdDate,
                      updatedDate: data.attributes.updatedDate,
                    }}
                    onView={() =>
                      viewPage(
                        data.id,
                        data.attributes.userId,
                        publishedPages[data.id]
                      )
                    }
                    onEdit={handleOnEdit}
                    onDelete={handleOnDelete}
                    publishedInfo={publishedPages[data.id]}
                    onPublish={handlePublish}
                    onUpdatePublish={handleUpdatePublish}
                    isPublishing={isPublishing === data.id}
                  />
                ))
              ) : (
                <div className="max-w-7xl mx-auto w-full absolute -top-6 left-0">
                  <NoItemFound content="Landing Page not found" />
                </div>
              )}
            </ul>
          )}
        </div>

        <CustomPagination
          currentPage={currentPage}
          totalCount={pageData?.meta.total || 0}
          pageSize={pageData?.meta.per_page || 16}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default memo(LandingPages);
