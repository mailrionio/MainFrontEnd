import SkeletonTableList from "@/components/SkeletonLoaders/SkeletonTableList";
import { baseURL, formatDateAndTime, searchData, sortData } from "@/helpers";
import { useViewOrganizationLists } from "@/services/listManagement/use-list";
import { useOrganizationContext } from "@/context/OrganizationContext";
import { useDeleteList } from "@/services/listManagement/use-list";
import DeleteConfirmation from "@/components/DeleteConfirmation";
import HeadingEffect from "@/components/TransitionEffects/Heading";
import usePageMetadata from "@/components/UsePageMetadata";
import NoItemFound from "@/components/NoItemFound/index";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useEffect, useMemo, useState } from "react";
import Pagination from "@/components/Pagination";
import { useUtil } from "@/context/UtilProvider";
import { useNavigate } from "react-router-dom";
import Button from "@/components/Button";
import CreateNewlist from "./CreateNewlist";
import { IList } from "@/config";
import { toast } from "sonner";

interface props {
  row: IList;
}

const itemsPerPage = 10;

const ListManagement = () => {
  const {
    selectedOrganization: { id },
  } = useOrganizationContext();
  const navigate = useNavigate();
  const [selectAll, setSelectAll] = useState(false);
  const [selectedRows, setSelectedRows] = useState<IList[]>([]);
  const [showCreateList, setShowCreateList] = useState(false);
  const [activeList, setActiveList] = useState<IList | null>({
    created_date: "",
    id: "",
    organization: "",
    number_of_contacts: 0,
    title: "",
  });
  const { searchQuery, setPageSearch } = useUtil();
  const [listsLocal, setListsLocal] = useState<IList[]>([]);
  const [isLoading, setIsloading] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [openDeleteList, setOpenDeleteList] = useState<boolean>(false);
  const { mutateAsync: deleteListMutation, isPending: deleteLoading } =
    useDeleteList();

  useEffect(() => {
    setPageSearch({ content: "List management", show: true });
  }, []);

  usePageMetadata({
    title: "List Management | Mailrion",
    description: "Create and manage your lists here",
  });

  // services query for lists
  const listsQuery = useViewOrganizationLists(id);

  useEffect(() => {
    setIsloading(listsQuery.isLoading);
    if (listsQuery.data?.data) {
      const mapped: IList[] = listsQuery.data.data.map((d) => ({
        created_date: d.attributes.created_on,
        id: d.id,
        organization: d.attributes.organization,
        number_of_contacts: d.attributes.number_of_contacts,
        title: d.attributes.campaign_title,
      }));
      setListsLocal(mapped);
    }
  }, [listsQuery.isLoading, listsQuery.data]);

  const toggleSelectAll = () => {
    setSelectAll(!selectAll);

    const selectedRows = selectAll ? [] : listsLocal.slice();

    setSelectedRows(selectedRows);
  };

  const handleRowClick = (row: IList) => {
    if (selectedRows.includes(row)) {
      setSelectedRows(
        selectedRows.filter((selectedRow) => selectedRow !== row)
      );
    } else {
      setSelectedRows([...selectedRows, row]);
    }
  };

  const toggleMoreOptions = (row: IList) => {
    setActiveList((prevListId) => (prevListId?.id === row.id ? null : row));
  };

  // pagination logic to be passed to the pagination component
  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * itemsPerPage;
    const lastPageIndex = firstPageIndex + itemsPerPage;
    return listsLocal.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, listsLocal]);

  let deleteCount = 0;

  const handleDeleteList = async () => {
    try {
      for (const list of selectedRows) {
        await deleteListMutation(list.id);
        deleteCount++;
        await new Promise((resolve) => setTimeout(resolve, 300));
      }
      toast.success(`${deleteCount} lists deleted successfully`);
      setSelectedRows([]);
    } catch (_e) {
      toast.error(`something went wrong, try again`);
      setSelectedRows([]);
    } finally {
      setOpenDeleteList(false);
    }
  };

  const RenderMoreOptions = ({ row }: props) => {
    return (
      <div className="absolute space-y-3 w-fit bg-white dark:bg-gray-700 shadow-lg rounded-lg py-3 px-4 right-12 z-[50] border border-gray-200 dark:border-gray-600">
        <p
          onClick={() =>
            navigate(`/${baseURL()}/add-contact-to-list/${row.id}`)
          }
          className="cursor-pointer text-gray-700 dark:text-gray-200 hover:text-primary transition-colors duration-200"
        >
          Add contacts
        </p>
        <p className="cursor-pointer text-gray-700 dark:text-gray-200 hover:text-primary transition-colors duration-200">
          Make default
        </p>
        <p
          onClick={() => navigate(`/${baseURL()}/list-contacts/${row.id}`)}
          className="cursor-pointer text-gray-700 dark:text-gray-200 hover:text-primary transition-colors duration-200"
        >
          Show contacts
        </p>
        <p
          onClick={() => navigate(`/${baseURL()}/new-campaign`)}
          className="cursor-pointer text-gray-700 dark:text-gray-200 hover:text-primary transition-colors duration-200"
        >
          Send message
        </p>
      </div>
    );
  };

  return (
    <div className="overflow-hidden">
      {showCreateList && (
        <CreateNewlist
          handleClose={() => setShowCreateList(false)}
          orgID={id}
        />
      )}

      {openDeleteList && (
        <DeleteConfirmation
          title="Delete list?"
          content="Are you sure you want to delete this list?"
          subtitle="This can't be undone"
          handleClose={() => setOpenDeleteList(false)}
          actionBtnClick={handleDeleteList}
          isLoading={deleteLoading}
          width="400px"
          height="250px"
        />
      )}

      {activeList !== null && (
        <div
          className="fixed inset-0 bg-transparent z-40"
          onClick={() => setActiveList(null)}
        />
      )}

      {/* Header */}
      <header className="border-b border-gray-300 dark:border-gray-700">
        <div className="max-w-7xl mx-auto p-4 flex justify-between items-center flex-wrap md:flex-nowrap">
          <HeadingEffect>
            <h1 className="text-3xl font-semibold mb-2 md:mb-0">
              List Management
            </h1>
          </HeadingEffect>
          <Button
            plusIcon
            size="small"
            text="Create new list"
            className="whitespace-nowrap"
            onClick={() => setShowCreateList(true)}
          />
        </div>
      </header>

      {/* Filters */}
      <div className="border-b border-gray-300 dark:border-gray-700">
        <div className="max-w-7xl mx-auto p-4">
          <div className="flex items-center space-x-4">
            <div className="text-sm font-medium text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-600 px-3 py-1 rounded-md">
              All ({listsLocal.length})
            </div>
            {/* Future filter options */}
          </div>
        </div>
      </div>

      {/* Bulk select */}
      {selectedRows.length > 0 && (
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <strong className="text-gray-700 text-base font-medium">
            {selectedRows.length} File(s) Selected
          </strong>
          <div
            onClick={() => setOpenDeleteList(true)}
            className="bg-red-500 text-white px-4 py-2 rounded-lg cursor-pointer hover:scale-110 transition-transform duration-150"
          >
            <p className="text-sm">Delete</p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto p-4 overflow-auto h-[calc(100dvh-230px)]  lg:h-[calc(100dvh-231px)]">
        {/* List Table */}
        <div className="overflow-auto h-full">
          {isLoading ? (
            <SkeletonTableList />
          ) : listsLocal.length > 0 ? (
            <table className="w-full rounded-lg text-left text-sm shadow-md text-gray-700 dark:text-gray-200">
              <thead className="bg-gray-100 dark:bg-gray-800">
                <tr className="border-b border-gray-300 dark:border-gray-500">
                  <th className="p-3 font-semibold flex items-center">
                    <input
                      type="checkbox"
                      checked={selectAll}
                      onChange={toggleSelectAll}
                      className="mr-2"
                    />
                    Name
                  </th>
                  <th className="p-3 font-semibold">Date Created</th>
                  <th className="p-3 font-semibold">Number of Contacts</th>
                  <th className="p-3"></th>
                </tr>
              </thead>
              <tbody>
                {searchData(
                  sortData(
                    currentTableData,
                    (item) => new Date(item.created_date),
                    new Date()
                  ),
                  searchQuery,
                  "title"
                ).map((item, index) => (
                  <tr
                    key={index}
                    className={`border-b border-gray-200 dark:border-gray-700 hover:bg-gray-300 hover:dark:bg-gray-900 ${
                      index % 2 === 0
                        ? "bg-gray-50 dark:bg-gray-700"
                        : "bg-white dark:bg-gray-800"
                    } ${
                      selectedRows.includes(item) ? "bg-red-100" : ""
                    } transition-colors`}
                  >
                    {activeList?.id === item.id && (
                      <RenderMoreOptions row={item} />
                    )}
                    <td className="p-3 flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(item)}
                        onChange={() => handleRowClick(item)}
                        className="mr-2"
                      />
                      {item.title}
                    </td>
                    <td className="p-3">
                      {formatDateAndTime(item.created_date).date}
                    </td>
                    <td className="p-3">{item.number_of_contacts}</td>
                    <td
                      className="p-3 text-right "
                      onClick={() => toggleMoreOptions(item)}
                    >
                      <button className="hover:text-gray-600 cursor-pointer">
                        <BsThreeDotsVertical className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <NoItemFound content="Lists you have created will appear here!" />
          )}
        </div>

        {/* Pagination */}
        <Pagination
          className="w-full flex justify-between items-center mt-5 p-4"
          currentPage={currentPage}
          totalCount={listsLocal.length}
          pageSize={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default ListManagement;
