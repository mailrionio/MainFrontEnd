import { useGetSingleValidatedEmail } from "@/services/emailValidation/use-emailValidation";
import { useEmailValidationContext } from "@/context/EmailValidationContext";
import usePageMetadata from "@/components/UsePageMetadata";
import ButtonSpinner from "@/components/ButtonSpiner";
import NoItemFound from "@/components/NoItemFound";
import PageHeader from "@/components/PageHeader";
import { useParams } from "react-router-dom";
import { FcDownload } from "react-icons/fc";
import ToolTip from "@/components/ToolTip";
import Button from "@/components/Button";
import { useEffect } from "react";
import ChartJS from "../Chartjs";
import {
  ConvertFileNumberToSize,
  calculatePercentage,
  formatDateAndTime,
  useQueryParams,
} from "@/helpers";

const EmailValidationDetails = () => {
  const { id } = useParams<{ id: string }>();
  const emailid = useQueryParams("email-id");
  const { emailDetails, isValidationLoading } = useEmailValidationContext();
  const { refetch } = useGetSingleValidatedEmail(emailid as string);

  const totalRecords =
    Number(emailDetails.attributes?.good_email_count) +
    Number(emailDetails.attributes?.bad_email_count);

  const myData = [
    { x: "Clean", y: Number(emailDetails.attributes?.good_email_count) || 0 },
    { x: "Dirty", y: Number(emailDetails.attributes?.bad_email_count) || 0 },
  ];

  usePageMetadata({
    title: "Email Validation Details",
    description: "Email Validation Details",
  });

  useEffect(() => {
    if (!emailDetails.id && emailid) {
      refetch();
    }
  }, [emailid, emailDetails.id, refetch]);

  return (
    <div className="min-h-[100dvh] bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <PageHeader
        title={`Details for ${emailDetails.attributes?.file_name ?? ""}`}
        backLink={-1}
        useBackArrow
      >
        <Button
          text="See all files"
          to={`/organization/${id}/email-validation/all-results`}
          arrIcon
        />
      </PageHeader>

      {/* Loading */}
      {isValidationLoading ? (
        <div className="flex justify-center py-12">
          <ButtonSpinner />
        </div>
      ) : (
        <>
          {emailDetails.id ? (
            <div className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">
              <div className="flex flex-col gap-8 lg:flex-row">
                {/* Tables Section */}
                <div className="flex-1 space-y-6">
                  {/* File Info Table */}
                  <div className="overflow-hidden rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800">
                    <table className="w-full table-auto">
                      <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                            Filename
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                            Date created
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                            File size
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-t border-gray-200 dark:border-gray-700">
                          <td className="px-4 py-3 text-sm font-semibold text-gray-900 dark:text-white">
                            {emailDetails.attributes?.file_name}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                            {formatDateAndTime(emailDetails.attributes?.date_created).date} |{" "}
                            {formatDateAndTime(emailDetails.attributes?.date_created).time}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                            {ConvertFileNumberToSize(emailDetails.attributes?.file_size)}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Summary Table */}
                  <div className="overflow-hidden rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800">
                    <table className="w-full table-auto">
                      <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                            Total record
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                            Duplicate
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                            Status
                          </th>
                          <th className="px-4 py-3"></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-t border-gray-200 dark:border-gray-700">
                          <td className="px-4 py-3 text-sm font-semibold text-gray-900 dark:text-white">
                            {totalRecords}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                            {emailDetails.attributes?.no_of_duplicates}
                          </td>
                          <td className="px-4 py-3">
                            <span className="inline-block rounded-full bg-green-100 dark:bg-green-900/30 px-3 py-1 text-xs font-medium text-green-700 dark:text-green-400">
                              Completed
                            </span>
                          </td>
                          <td></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Results Table */}
                  <div className="overflow-hidden rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800">
                    <table className="w-full table-auto">
                      <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                            Types
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                            Count
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                            Percentage
                          </th>
                          <th className="px-4 py-3"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {/* Clean Row */}
                        <tr className="border-t border-gray-200 dark:border-gray-700">
                          <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">
                            Clean
                          </td>
                          <td className="px-4 py-3 text-sm font-medium text-green-600 dark:text-green-400">
                            {emailDetails.attributes?.good_email_count}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                            {calculatePercentage(
                              Number(emailDetails.attributes?.good_email_count),
                              totalRecords
                            )}
                            %
                          </td>
                          <td className="px-4 py-3 text-center">
                            <ToolTip
                              position="top"
                              content={`Click to download the good ${
                                emailDetails.attributes?.file_name.split(".")[1]
                              } file`}
                              handleClick={() => {
                                window.open(
                                  emailDetails.attributes?.good_excel_upload_file_url
                                );
                              }}
                            >
                              <button className="text-secondary hover:text-primary transition-colors">
                                <FcDownload className="h-5 w-5" />
                              </button>
                            </ToolTip>
                          </td>
                        </tr>

                        {/* Bad Row */}
                        <tr className="border-t border-gray-200 dark:border-gray-700">
                          <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">
                            Bad
                          </td>
                          <td className="px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400">
                            {emailDetails.attributes?.bad_email_count}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                            {calculatePercentage(
                              Number(emailDetails.attributes?.bad_email_count),
                              totalRecords
                            )}
                            %
                          </td>
                          <td className="px-4 py-3 text-center">
                            <ToolTip
                              position="top"
                              content={`Click to download the bad ${
                                emailDetails.attributes?.file_name.split(".")[1]
                              } file`}
                              handleClick={() => {
                                const link = document.createElement("a");
                                link.href = emailDetails.attributes?.bad_excel_upload_file_url || "";
                                link.download = emailDetails.attributes?.file_name || "bad_file";
                                link.click();
                              }}
                            >
                              <button className="text-secondary hover:text-primary transition-colors">
                                <FcDownload className="h-5 w-5" />
                              </button>
                            </ToolTip>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Chart Sidebar */}
                <aside className="hidden lg:block lg:w-80">
                  <ChartJS
                    data={myData}
                    colorPallete={[
                      { name: "Clean", color: "#04972D" },
                      { name: "Dirty", color: "#cc400c" },
                    ]}
                  />
                </aside>
              </div>
            </div>
          ) : (
            <NoItemFound content="Nothing to see here :)" />
          )}
        </>
      )}
    </div>
  );
};

export default EmailValidationDetails;