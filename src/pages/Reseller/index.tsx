import usePageMetadata from "@/components/UsePageMetadata";
import { HiOutlineEyeSlash } from "react-icons/hi2";
import NoItemFound from "@/components/NoItemFound";
import PageHeader from "@/components/PageHeader";
import { AiFillDelete } from "react-icons/ai";
import Button from "@/components/Button";
import { FaPlus } from "react-icons/fa";
import AddMember from "./AddMember";
import { useState } from "react";

const Reseller = () => {
  const [openAddMember, setOpenAddMember] = useState(false);
  const [reseller, setReseller] = useState([
    { name: "john" },
    { name: "Temi Matthew" },
  ]);

  usePageMetadata({ title: "Reseller", description: "Manage your resellers" });

  return (
    <div className="h-[calc(100dvh-80px)] mt-20 px-4 sm:px-6 lg:px-8 py-8 overflow-auto bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      {openAddMember && (
        <AddMember handleClose={() => setOpenAddMember(false)} />
      )}
      <PageHeader title="Reseller" backLink={-1} useBackArrow>
        <Button
          className="whitespace-nowrap"
          text="Add Reseller"
          icon={<FaPlus />}
          onClick={() => setOpenAddMember(true)}
        />
      </PageHeader>
      <div className="max-w-7xl mx-auto py-2">
        <h3 className="text-gray-900 dark:text-gray-100 mb-2">Members (0)</h3>
        {reseller.length > 0 ? (
          <div className="border border-gray-300 dark:border-gray-700 rounded-lg overflow-x-auto shadow-sm bg-white dark:bg-gray-900 dark:text-gray-100">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                <tr>
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">
                    Name
                  </th>
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">
                    Email
                  </th>
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">
                    Password
                  </th>
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">
                    Access
                  </th>
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">
                    Date created
                  </th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition">
                  <td className="px-4 py-3 whitespace-nowrap">John Doe</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    johndoee@gmail.com
                  </td>
                  <td className="px-4 py-3 flex items-center gap-2 whitespace-nowrap">
                    <span className="password tracking-widest">********</span>
                    <button
                      type="button"
                      className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                    >
                      <HiOutlineEyeSlash className="w-6" />
                    </button>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">Admin</td>
                  <td className="px-4 py-3 whitespace-nowrap">2021-09-21</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      className="text-red-500 hover:text-red-600 transition cursor-pointer"
                    >
                      <AiFillDelete className="w-6" />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <NoItemFound content="Resellers you add will appear here." />
        )}
      </div>
    </div>
  );
};

export default Reseller;
