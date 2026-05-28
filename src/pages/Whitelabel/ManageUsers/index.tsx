import usePageMetadata from "@/components/UsePageMetadata";
import { AiFillDelete, AiFillEdit } from "react-icons/ai";
import PageHeader from "@/components/PageHeader";
import Button from "@/components/Button";
import AddMember from "./AddMember";
import { useState } from "react";
import { FaPlus } from "react-icons/fa6";


const ManageUsers = () => {
  const [adduser, setAdduser] = useState(false);

  usePageMetadata({
    title: "Manage Users",
    description: "Manage your white label users.",
  });

  return (
    <div className="h-[calc(100dvh-80px)] mt-20 px-4 sm:px-6 lg:px-8 py-8 overflow-auto bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      {adduser && <AddMember handleClose={() => setAdduser(false)} />}
      <PageHeader title="Manage users" useBackArrow backLink={-1}>
        <div className="flex justify-between gap-2 items-center mt-1">
          <Button
            text="Add User"
            icon={<FaPlus />}
            onClick={() => setAdduser(true)}
          />
          <Button text="Export Users" variant="outline" />
        </div>
      </PageHeader>
      <div className="max-w-7xl mx-auto py-2">
        <h3 className="mb-2">Users (3)</h3>
        <div className="w-full overflow-auto">
          <table className="w-full border border-gray-200 dark:border-gray-700 border-collapse rounded-lg">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-800">
                <th className="text-left text-sm font-bold leading-5 p-3 border-r border-gray-200 dark:border-gray-700">
                  Name
                </th>
                <th className="text-left text-sm font-bold leading-5 p-3 border-r border-gray-200 dark:border-gray-700">
                  Email
                </th>
                <th className="text-left text-sm font-bold leading-5 p-3 border-r border-gray-200 dark:border-gray-700">
                  Country
                </th>
                <th className="text-left text-sm font-bold leading-5 p-3 border-r border-gray-200 dark:border-gray-700">
                  Date created
                </th>
                <th className="p-3 border-r border-gray-200 dark:border-gray-700"></th>
              </tr>
            </thead>
            <tbody>
              <tr className="cursor-pointer odd:bg-white even:bg-gray-50 dark:odd:bg-gray-900 dark:even:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                <td className="p-3 text-left text-sm font-medium">
                  <p className="text-blue-600 dark:text-blue-400 font-semibold text-base">
                    John Doe
                  </p>
                </td>
                <td className="p-3 text-left text-sm font-medium">
                  johndoee@gmail.com
                </td>
                <td className="p-3 text-left text-sm font-medium">
                  United States
                </td>
                <td className="p-3 text-left text-sm font-medium">
                  2021-09-21
                </td>
                <td className="p-3 flex gap-4 items-center">
                  <AiFillEdit className="text-blue-500 hover:text-blue-600 transition cursor-pointer" />
                  <AiFillDelete className="text-red-500 hover:text-red-600 transition cursor-pointer" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageUsers;
