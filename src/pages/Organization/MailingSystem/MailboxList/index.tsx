import { useOrganizationContext } from "@/context/OrganizationContext";
import SkeletonMail from "@/components/SkeletonLoaders/SkeletonMail";
import { useMailingContext } from "@/context/MailingContext";
import usePageMetadata from "@/components/UsePageMetadata";
import React, { useEffect, useState } from "react";
import SearchInput from "@/components/SearchInput";
import {
  GetAdminMailsResponse,
  BOX,
  Mail,
} from "@/services/mailbox/mailbox-interfaces";
import NoItemFound from "@/components/NoItemFound";
import { useUtil } from "@/context/UtilProvider";
import Portalbar from "@/components/Portalbar";
import { FiRefreshCcw } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import ToolTip from "@/components/ToolTip";
import {
  useDeleteMailForever,
  useMarkMailAsRead,
  usePermanentDeleteMail,
} from "@/services/mailbox/use-mailbox";
import { toast } from "sonner";
import "./mailbox-list.scss";
import {
  baseURL,
  extractName,
  formatTimeOrDate,
  getFirstLetters,
} from "@/helpers";
import { cn } from "@/helpers/utils";
import Spinner from "@/components/ButtonSpiner";

interface MailboxListProps {
  isAdmin?: boolean;
  title: BOX;
  selectedMailId: string;
  onSelectMail: any;
  onDeleteMail: any;
  startReading: boolean;
  startDeleting: boolean;
  setStartDeleting: (value: boolean) => void;
  handleStartReading: () => void;
  userMails: GetAdminMailsResponse | undefined;
  isLoading: boolean;
  isFetching: boolean;
  refetch: () => void;
  refetchTrash: () => void;
  mailboxType: BOX;
}

const MailboxList: React.FC<MailboxListProps> = ({
  isAdmin,
  title,
  selectedMailId,
  onSelectMail,
  handleStartReading,
  startDeleting,
  userMails,
  isLoading,
  isFetching,
  refetch,
  refetchTrash,
  mailboxType,
}) => {
  const [mails, setMails] = useState<Array<Mail>>([]);
  const [allMails, setAllMails] = useState<Array<Mail>>([]);
  const { mailCount, startReading, setStartReading, setMailCount } =
    useMailingContext();
  const navigate = useNavigate();

  // loading flags from hooks
  const [filter, setFilter] = useState<string>("All");
  const handleSelectMail = (mailObject: any) => {
    onSelectMail(mailObject);
  };
  const { searchQuery, setGlobalLoader, setPageSearch } = useUtil();
  const {
    selectedOrganization: { id: orgID, primaryMember },
  } = useOrganizationContext();
  const [mailCheckedList, setMailCheckedList] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [deletedItemUids, setDeletedItemUids] = useState<Set<string>>(
    new Set()
  );
  const { mutateAsync: deleteMailForeverTrash } =
    useDeleteMailForever();
  const { mutateAsync: markAsRead } = useMarkMailAsRead();
  const [isDeletingAll, setIsDeletingAll] = useState(false);
  const { mutateAsync: moveMultipleToTrash, isPending: isMoving } =
    usePermanentDeleteMail();

  usePageMetadata({
    title: `${title} ${
      title === "INBOX" ? `${mailCount > 0 ? `(${mailCount})` : ""}` : ""
    } | Mailrion`,
    description: "Create and manage your organizations here",
  });

  useEffect(() => {
    setPageSearch({ content: `${title} mails`, show: true });
  }, [title]);

  // search logic
  const handleSearch = (mails: Array<Mail>) => {
    return mails?.filter(
      (mail) =>
        mail.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mail.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mail.body.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  // pagination logic
  const itemsPerPage = 50;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  let sortedMails: Array<Mail> = [];
  if (mails && mails.length > 0) {
    sortedMails = [...mails].sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return dateB.getTime() - dateA.getTime();
    });
  }
  const searchedAndSortedMails = handleSearch(sortedMails);
  const totalPages = Math.ceil(mails?.length / itemsPerPage);
  const totalFilteredAndSortedMails = searchedAndSortedMails?.length;
  const paginatedSearchedAndSortedMails = searchedAndSortedMails?.slice(
    startIndex,
    endIndex
  );

  // pagination handlers
  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage <= totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  // reset pagination on each title change
  useEffect(() => {
    setCurrentPage(1);
  }, [title, mails]);

  // Clear mails immediately when title changes to show loading state
  // React Query will automatically fetch when mailboxType (query key) changes
  useEffect(() => {
    setAllMails([]);
    setMails([]);
    setCurrentPage(1);
    // Clear deleted items when switching mailboxes
    setDeletedItemUids(new Set());
  }, [title]);

  // Update mails when new data arrives
  // Filter out deleted items to prevent them from reappearing
  useEffect(() => {
    if (userMails?.box) {
      // Filter out any items that are marked as deleted
      const filteredMails = userMails.box.filter(
        (mail: any) => !deletedItemUids.has(String(mail.uid))
      ) as any[];
      setAllMails(filteredMails);
      setMails(filteredMails);
      if (title === "INBOX") setMailCount(filteredMails.length);
    } else {
      setAllMails([]);
      setMails([]);
      if (title === "INBOX") setMailCount(0);
    }
  }, [userMails, deletedItemUids]);

  const handleFilter = (filter: string) => {
    switch (filter) {
      case "All":
        setMails(allMails);
        break;
      case "Unread":
        setMails(allMails.filter((mail) => mail.unread === true));
        break;
      case "Past 7 days":
        setMails(
          allMails.filter(
            (mail) =>
              new Date(mail.date).getTime() >=
              new Date().getTime() - 7 * 24 * 60 * 60 * 1000
          )
        );
        break;
      default:
        setMails(allMails);
        break;
    }
  };

  const handleMarkAsRead = async (mail: Mail) => {
    if (!mail.unread) return;

    // Optimistically update UI
    setMails((prev) =>
      prev.map((m) => (m.uid === mail.uid ? { ...m, unread: false } : m))
    );
    setAllMails((prev) =>
      prev.map((m) => (m.uid === mail.uid ? { ...m, unread: false } : m))
    );

    try {
      await markAsRead({
        box: title,
        mailUID: [mail.uid],
        mark: false,
      });
      // No need to manually refetch - React Query will handle it via invalidation
    } catch (_e) {}
  };

  const getChecked = (e: any) => {
    let checkedList = [...mailCheckedList];
    if (e.target.checked) {
      checkedList = [...mailCheckedList, e.target.value];
    } else {
      checkedList = mailCheckedList.filter((item) => item !== e.target.value);
    }
    setMailCheckedList(checkedList);
  };

  // Handles both: checkedListToDelete (when specific mails selected) and allUIDsToDelete (when deleting all)
  const handleMoveMultipleMailToTrash = async (deleteAll = false) => {
    setIsDeletingAll(deleteAll);
    const checkedListToDelete = [...mailCheckedList];
    const allUIDsToDelete = allMails.map((mail) => String(mail.uid));
    const targetUIDs = deleteAll ? allUIDsToDelete : checkedListToDelete;

    // Store previous state for error recovery
    const previousMails = [...mails];
    const previousAllMails = [...allMails];

    // Add deleted UIDs to the set to filter them out from future updates
    setDeletedItemUids((prev) => {
      const newSet = new Set(prev);
      targetUIDs.forEach((uid) => newSet.add(uid));
      return newSet;
    });

    // Optimistically remove items from the list immediately
    const remainingMails = mails.filter(
      (mail) => !targetUIDs.includes(String(mail.uid))
    );
    setMails(remainingMails);
    // Also update allMails for filter consistency
    const remainingAllMails = allMails.filter(
      (mail) => !targetUIDs.includes(String(mail.uid))
    );
    setAllMails(remainingAllMails);

    // Clear checked list if 'deleteAll' or no checked left
    setMailCheckedList(
      deleteAll
        ? []
        : remainingMails
            .map((m) => String(m.uid))
            .filter((uid) => checkedListToDelete.includes(uid))
    );

    try {
      await moveMultipleToTrash({
        box: mailboxType,
        mailIds: targetUIDs,
      });
      refetch();
      refetchTrash();
      if (title === "INBOX") setMailCount(remainingMails?.length);
    } catch (error) {
      // On error, restore the items by removing them from deleted set and restoring state
      setDeletedItemUids((prev) => {
        const newSet = new Set(prev);
        targetUIDs.forEach((uid) => newSet.delete(uid));
        return newSet;
      });
      setMails(previousMails);
      setAllMails(previousAllMails);
      setMailCheckedList(checkedListToDelete);
    } finally {
      setStartReading(false);
      setIsDeletingAll(false);
    }
    // window.history.replaceState(null, "Mailrion", window.location.pathname);
  };

  const updateLoaderMessage = (deleted: number, mails: any[]) => {
    setGlobalLoader({
      loading: true,
      message: `(${deleted} of ${mails.length}) deleted`,
    });
  };

  const handleDeleteAllSpam = async () => {
    if (mails.length === 0) return;
    let deleted = 0;
    toast.info("Deleting all spam this may take a while");
    updateLoaderMessage(deleted, mails);

    for (const mailId of mails) {
      try {
        await deleteMailForeverTrash({
          primaryMemberID: primaryMember.id,
          orgID: orgID as string,
          box: "Spam",
          mailId: `${mailId.uid}`,
        });
        deleted++;
        await new Promise((resolve) => setTimeout(resolve, 1000));
        updateLoaderMessage(deleted, mails);
        refetchTrash();
      } catch (error) {
        // Handle error
      }
    }
    if (deleted !== 0) {
      setGlobalLoader({ loading: false, message: "" });
      // No need to manually refetch - React Query will handle it via invalidation
      setMailCheckedList([]);
      setStartReading(false);
      toast.success("All spam deleted");
    }
    // window.history.replaceState(null, "Mailrion", window.location.pathname);
  };

  const handleMailClick = (mail: Mail) => {
    if (title === "Drafts") {
      localStorage.setItem("drafts", JSON.stringify(mail));
      localStorage.setItem("draftId", JSON.stringify(mail.uid));
      handleMarkAsRead(mail);
      navigate(`/${baseURL()}/compose-new-mail${isAdmin ? "?admin=true" : ""}`);
    } else {
      handleStartReading();
      handleSelectMail(mail);
      handleMarkAsRead(mail);
      setStartReading(true);
      navigate(
        `/${baseURL()}/${title.toLocaleLowerCase()}${
          isAdmin ? "?admin=true" : ""
        }`
      );
    }
  };

  return (
    <div
      className={`overflow-auto border-r border-gray-200 dark:border-gray-700 h-auto xl:h-[calc(100dvh-84px)] shrink-0 ${
        startReading ? "w-[350px] hidden md:block overflow-y-hidden" : "w-full"
      }`}
    >
      {title === "Spam" ? (
        <Portalbar
          selectedItems={mailCheckedList}
          deleteText={"Move to trash"}
          isDeleting={startDeleting || isMoving}
          onDelete={() => handleMoveMultipleMailToTrash()}
          onClearSelection={() => setMailCheckedList([])}
        />
      ) : title === "Trash" ? (
        <Portalbar
          selectedItems={mailCheckedList}
          deleteText={"Delete forever"}
          isDeleting={startDeleting || isMoving}
          onDelete={() => handleMoveMultipleMailToTrash()}
          onClearSelection={() => setMailCheckedList([])}
        />
      ) : (
        <Portalbar
          selectedItems={mailCheckedList}
          deleteText={"Move to trash"}
          isDeleting={startDeleting || isMoving}
          onDelete={() => handleMoveMultipleMailToTrash()}
          onClearSelection={() => setMailCheckedList([])}
        />
      )}

      {/* Header */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto h-[61px] flex justify-between items-center px-4">
          <div>
            <h2 className="text-2xl font-semibold font-poppins text-gray-800 dark:text-gray-100">
              {`${title} ${isAdmin ? ` (${primaryMember.name})` : ""}`}
            </h2>
          </div>
          {title === "INBOX" && mailCount > 0 && (
            <div className="text-sm font-medium text-gray-600 dark:text-gray-300">
              {mailCount}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Search */}
      <div className="block md:hidden mt-3 px-3">
        <SearchInput />
      </div>

      {/* Filters */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-2 py-2 ">
          <div className="flex items-center gap-2 text-sm">
            {["Inbox"].includes(title) ? (
              <>
                {["All", "Unread", "Past 7 days"].map((opt) => (
                  <div
                    key={opt}
                    onClick={() => {
                      setFilter(opt);
                      handleFilter(opt);
                    }}
                    className={`cursor-pointer px-3 py-1 rounded-md font-medium ${
                      filter === opt
                        ? "bg-primary text-white"
                        : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600"
                    }`}
                  >
                    {opt}
                  </div>
                ))}
              </>
            ) : (
              <>
                {["All", "Past 7 days"].map((opt) => (
                  <div
                    key={opt}
                    onClick={() => {
                      setFilter(opt);
                      handleFilter(opt);
                    }}
                    className={`cursor-pointer px-3 py-1 rounded-md font-medium ${
                      filter === opt
                        ? "bg-primary text-white"
                        : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600"
                    }`}
                  >
                    {opt}
                  </div>
                ))}
              </>
            )}
          </div>
          {isFetching && !startReading ? (
            <div className="-mt-1">
              <Spinner size="small" />
            </div>
          ) : (
            <ToolTip
              content="refresh"
              position="top"
              className="mr-6"
              handleClick={() => {
                setStartReading(false);
                refetch();
              }}
            >
              <FiRefreshCcw className="cursor-pointer text-gray-600 dark:text-gray-300" />
            </ToolTip>
          )}
        </div>
      </div>

      {/* Pagination */}
      {mails?.length > 0 && (
        <div className="max-w-7xl mx-auto flex items-center justify-between px-3 py-2 text-sm border-b border-gray-200 dark:border-gray-700">
          <p className="text-gray-700 dark:text-gray-300">
            {startIndex + 1} - {Math.min(endIndex, totalFilteredAndSortedMails)}{" "}
            of {totalFilteredAndSortedMails}
          </p>
          <div className="flex items-center gap-2">
            <ToolTip
              disabled={currentPage === 1}
              content="previous"
              position="top"
              handleClick={handlePrevPage}
            >
              <button
                disabled={currentPage === 1}
                className={`px-2 py-1 rounded ${
                  currentPage === 1
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                &lt;
              </button>
            </ToolTip>
            <p>{currentPage}</p>
            <ToolTip
              disabled={currentPage >= totalPages}
              content="next"
              position="top"
              handleClick={handleNextPage}
            >
              <button
                disabled={currentPage === totalPages}
                className={`px-2 py-1 rounded ${
                  currentPage >= totalPages
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                &gt;
              </button>
            </ToolTip>
          </div>
        </div>
      )}

      {/* Notices */}
      {(title === "Spam" || title === "Trash") && (
        <div className="p-1">
          <div className="rounded-lg bg-gray-100 dark:bg-gray-800 flex flex-col items-center justify-center text-center p-2">
            <p className="text-xs md:text-sm text-gray-700 dark:text-gray-300">
              {title === "Spam"
                ? "Messages that have been in Spam more than 30 days will be automatically deleted. Click on only trusted links."
                : "Messages that have been in Trash more than 30 days will be automatically deleted."}
            </p>
            <div
              onClick={() => handleMoveMultipleMailToTrash(true)}
              className="text-primary font-medium cursor-pointer mt-2 hover:underline"
            >
              {isMoving && isDeletingAll
                ? "Deleting..."
                : title === "Spam"
                ? "Delete all spam"
                : "Delete all"}
            </div>
          </div>
        </div>
      )}

      {/* Mail List */}
      <div
        className={cn(
          "max-w-7xl mx-auto px-3 pt-2 border-t border-gray-200 dark:border-gray-700 overflow-auto",
          title === "Spam" || title === "Trash"
            ? "h-[calc(100dvh-335px)] xl:h-[calc(100dvh-312px)]"
            : "h-[calc(100dvh-232px)] xl:h-[calc(100dvh-238px)]",
          (title === "Spam" || title === "Trash") &&
            startReading &&
            "xl:h-[calc(100dvh-335px)]"
        )}
      >
        {isLoading || (isFetching && !userMails) ? (
          <SkeletonMail />
        ) : paginatedSearchedAndSortedMails?.length > 0 ? (
          paginatedSearchedAndSortedMails.map((mailbox, index) => {
            return (
              <div key={mailbox.uid} className="flex items-center my-2">
                <input
                  type="checkbox"
                  value={mailbox.uid}
                  onChange={getChecked}
                  className="mr-2 accent-primary focus:ring-0 focus:outline-none checked:bg-primary bg-transparent"
                />
                <div
                  onClick={() => handleMailClick(mailbox)}
                  className={`w-full cursor-pointer border rounded-lg p-3 flex flex-col bg-transparent dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-transparent hover:border-gray-300 dark:hover:border-gray-500 transition ${
                    Number(selectedMailId) === Number(mailbox.uid)
                      ? "border-primary hover:border-primary-dark"
                      : "border-gray-200 dark:border-gray-700"
                  } ${
                    mailbox.unread
                      ? "border-black/80! hover:border-black! dark:border-white/80! dark:hover:border-white!"
                      : ""
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full border-2 border-gray-300 dark:border-gray-600 flex items-center justify-center text-gray-800 dark:text-gray-100 overflow-hidden">
                        {getFirstLetters(
                          extractName(mailbox.from as string) as any
                        )}
                      </div>
                      <div className="ml-3">
                        <p className="text-xs font-medium text-gray-700 dark:text-gray-200">
                          {extractName(mailbox.from)}
                        </p>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {formatTimeOrDate(mailbox.date)}
                    </div>
                  </div>
                  <div
                    className={`mt-1 text-sm ${
                      mailbox.unread
                        ? "text-blue-600 font-semibold"
                        : "text-gray-700 dark:text-gray-300"
                    }`}
                  >
                    {mailbox.subject}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <NoItemFound content={`No mails in ${title} yet`} />
        )}
      </div>
    </div>
  );
};

export default MailboxList;
