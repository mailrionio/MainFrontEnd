import SkeletonTableList from "@/components/SkeletonLoaders/SkeletonTableList";
import { useOrganizationContext } from "@/context/OrganizationContext";
import { formatDateAndTime, searchData, sortData } from "@/helpers";
import HeadingEffect from "@/components/TransitionEffects/Heading";
import DeleteConfirmation from "@/components/DeleteConfirmation";
import { useNavigate, useParams } from "react-router-dom";
import NoItemFound from "@/components/NoItemFound/index";
import { useEffect, useMemo, useState } from "react";
import Pagination from "@/components/Pagination";
import { useUtil } from "@/context/UtilProvider";
import { BsArrowLeft } from "react-icons/bs";
import {
  useDeleteListContact,
  useShowListContacts,
  useViewOrganizationLists,
} from "@/services/listManagement/use-list";
import { IContacts } from "@/config";
import { toast } from "sonner";

const itemsPerPage = 20;

const ListContacts = () => {
  const { listId } = useParams<string>();
  const [selectAll, setSelectAll] = useState(false);
  const [selectedRows, setSelectedRows] = useState<IContacts[]>([]);
  const { searchQuery, setPageSearch } = useUtil();
  const {
    selectedOrganization: { id: orgID },
  } = useOrganizationContext();
  const { data: selectedLists } = useViewOrganizationLists(orgID);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [openDeleteList, setOpenDeleteList] = useState<boolean>(false);
  const { data: contacts, isPending: isLoading } = useShowListContacts(listId!);
  const { mutateAsync: deleteContactMutation, isPending: deleteLoading } =
    useDeleteListContact();
  const selectedList = selectedLists?.data.find((lst) => lst.id === listId);
  const navigate = useNavigate();
  let deleteCount = 0;

  // Transform List data to IContacts format
  const transformedContacts = useMemo(() => {
    if (!contacts?.campaign_lists) return [];
    return contacts.campaign_lists.map((contact) => ({
      id: contact.id,
      list_name: contact.attributes.list,
      user: contact.attributes.name,
      email: contact.attributes.email,
      created_date: contact.attributes.created_on,
    }));
  }, [contacts]);

  // pagination logic to be passed to the pagination component
  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * itemsPerPage;
    const lastPageIndex = firstPageIndex + itemsPerPage;
    return transformedContacts.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, transformedContacts]);

  useEffect(() => {
    if (!contacts || !selectedLists) return;
    setPageSearch({
      content: selectedList?.attributes.campaign_title || "" + " contacts",
      show: true,
    });
  }, [selectedLists]);

  const toggleSelectAll = () => {
    if (!transformedContacts) return;
    setSelectAll(!selectAll);

    const selectedRows = selectAll ? [] : transformedContacts.slice();

    setSelectedRows(selectedRows);
  };

  const handleRowClick = (row: IContacts) => {
    if (selectedRows.includes(row)) {
      setSelectedRows(
        selectedRows.filter((selectedRow) => selectedRow !== row)
      );
    } else {
      setSelectedRows([...selectedRows, row]);
    }
  };

  const handleDeleteList = async () => {
    try {
      if (!selectedLists) return;
      for (const list of selectedRows) {
        await deleteContactMutation({
          listId: listId!,
          contactId: list.id as unknown as string,
        });
        deleteCount++;
      }
      setSelectedRows([]);
      navigate(-1);
    } catch (_e) {
      toast.error(`something went wrong, try again`);
      setSelectedRows([]);
    } finally {
      setOpenDeleteList(false);
    }
  };

  return (
    <div className="overflow-y-auto">
      {openDeleteList && (
        <DeleteConfirmation
          title="Delete list contact?"
          content="Are you sure you want to delete this list contact?"
          subtitle="This can't be undone"
          handleClose={() => setOpenDeleteList(false)}
          actionBtnClick={handleDeleteList}
          isLoading={deleteLoading}
          width="400px"
          height="250px"
        />
      )}

      {/* Header */}
      <header className=" border-b border-gray-300 dark:border-gray-700">
        <HeadingEffect>
          <div className="max-w-7xl mx-auto flex items-center px-4 py-4">
            <BsArrowLeft
              onClick={() => navigate(-1)}
              className="text-xl mr-4 cursor-pointer"
            />
            <h2 className="text-2xl font-semibold">
              {selectedList?.attributes.campaign_title.toUpperCase() || ""}{" "}
              Contacts
            </h2>
          </div>
        </HeadingEffect>
      </header>

      {/* Bulk select */}
      {selectedRows.length > 0 && (
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2">
          <strong className="text-gray-800 font-medium text-base">
            {`${selectedRows.length} File(s) Selected`}
          </strong>
          <div
            onClick={() => setOpenDeleteList(true)}
            className="px-4 py-2 bg-red-500 text-white rounded-lg cursor-pointer transform transition hover:scale-110"
          >
            <p className="text-sm">Delete</p>
          </div>
        </div>
      )}

      {/* Table Section */}
      <div className="max-w-7xl mx-auto overflow-auto h-[60vh] p-4">
        <div className="overflow-auto h-full">
          {isLoading ? (
            <SkeletonTableList />
          ) : (
            <>
              {transformedContacts && transformedContacts.length > 0 ? (
                <table className="w-full rounded-lg border-collapse shadow-md text-gray-700 dark:text-gray-200">
                  <thead>
                    <tr className="bg-gray-100 dark:bg-gray-800">
                      <th className="text-left text-sm font-bold py-2 px-4 flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={selectAll}
                          onChange={toggleSelectAll}
                          className="accent-primary"
                        />
                        List name
                      </th>
                      <th className="text-left text-sm font-bold py-2 px-4">
                        Name
                      </th>
                      <th className="text-left text-sm font-bold py-2 px-4">
                        Email
                      </th>
                      <th className="text-left text-sm font-bold py-2 px-4">
                        Created date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {searchData(
                      sortData(
                        currentTableData || [],
                        (item) => new Date(item.created_date),
                        new Date()
                      ),
                      searchQuery,
                      "user"
                    ).map((item, index) => (
                      <tr
                        key={index}
                        className={`border-b border-gray-200 dark:border-gray-700 hover:bg-gray-300 hover:dark:bg-gray-900 ${
                          index % 2 === 0
                            ? "bg-gray-50 dark:bg-gray-700"
                            : "bg-white dark:bg-gray-800"
                        } ${selectedRows.includes(item) ? "bg-red-100" : ""}`}
                      >
                        <td className="py-2 px-4 flex items-center text-sm font-medium">
                          <input
                            type="checkbox"
                            checked={selectedRows.includes(item)}
                            onChange={() => handleRowClick(item)}
                            className="mr-2 accent-primary"
                          />
                          {item.list_name}
                        </td>
                        <td className="py-2 px-4 text-sm font-medium">
                          {item.user}
                        </td>
                        <td className="py-2 px-4 text-sm font-medium">
                          {item.email}
                        </td>
                        <td className="py-2 px-4 text-sm font-medium">
                          {formatDateAndTime(item.created_date).date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <NoItemFound content="List contacts you add will appear here!" />
              )}
            </>
          )}
        </div>
      </div>

      {/* Pagination */}
      <Pagination
        className="flex justify-between items-center mt-5 px-4 py-2 w-full"
        currentPage={currentPage}
        totalCount={transformedContacts.length}
        pageSize={itemsPerPage}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default ListContacts;
