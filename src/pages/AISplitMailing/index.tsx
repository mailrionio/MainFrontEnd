import usePageMetadata from "@/components/UsePageMetadata";
import SelectField from "@/components/SelectField";
import PageHeader from "@/components/PageHeader";
import { useParams } from "react-router-dom";
import Button from "@/components/Button";

const AIsplitMailing = () => {
  usePageMetadata({
    title: "AI Split Mailing",
    description: "AI Split Mailing that provides A/B testing",
  });

  const { id } = useParams<{ id: string }>();

  const data = [
    {
      name: "First test",
      subject: "5 variant",
      status: "Running",
      sent: "2021-08-12 12:00",
      id: 1,
      delivered: 0,
      openRate: 34.5,
      clickRate: 12.5,
    },
    {
      name: "Second test",
      subject: "5 variant",
      status: "Draft",
      sent: "2021-08-12 12:00",
      id: 2,
      delivered: 0,
      openRate: 34.5,
      clickRate: 80.5,
    },
    {
      name: "Third test",
      subject: "3 variant",
      status: "Delivered",
      sent: "2021-08-12 12:00",
      id: 3,
      delivered: 5.6,
      openRate: 34.5,
      clickRate: 99.9,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader title="AI Split Mailing">
        <Button
          text="Create A/B test"
          to={`/organization/${id}/ai-spliter/create-ab-test`}
        />
      </PageHeader>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <SelectField
            handleChange={() => {}}
            name="status"
            value=""
            label="Status"
            required={false}
            options={["All status"]}
          />
          <SelectField
            handleChange={() => {}}
            name="list"
            value=""
            label="List"
            required={false}
            options={["All list"]}
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800">
        <table className="min-w-full divide-y divide-gray-300 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Sent on
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Delivered
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Open Rate
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Click Rate
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {/* Actions */}
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {data.map((item, index) => (
              <tr
                key={item.id}
                className={`${
                  index % 2 === 0
                    ? "bg-white dark:bg-gray-800"
                    : "bg-gray-50 dark:bg-gray-900"
                } hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors`}
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <p className="font-medium text-gray-900 dark:text-white">{item.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Subject test: <span className="font-medium">{item.subject}</span>
                  </p>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      item.status === "Running"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : item.status === "Draft"
                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                        : "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">
                  {item.sent}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">
                  {item.delivered === 0 ? "-" : `${item.delivered}%`}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">
                  {item.openRate}%
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">
                  {item.clickRate}%
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary-dark transition-colors"
                    aria-label="More options"
                  >
                    <svg
                      width="25"
                      height="24"
                      viewBox="0 0 25 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6"
                    >
                      <path
                        d="M14 4C14 4.82843 13.3284 5.5 12.5 5.5C11.6716 5.5 11 4.82843 11 4C11 3.17157 11.6716 2.5 12.5 2.5C13.3284 2.5 14 3.17157 14 4Z"
                        fill="currentColor"
                      />
                      <path
                        d="M14 12C14 12.8284 13.3284 13.5 12.5 13.5C11.6716 13.5 11 12.8284 11 12C11 11.1716 11.6716 10.5 12.5 10.5C13.3284 10.5 14 11.1716 14 12Z"
                        fill="currentColor"
                      />
                      <path
                        d="M12.5 21.5C13.3284 21.5 14 20.8284 14 20C14 19.1716 13.3284 18.5 12.5 18.5C11.6716 18.5 11 19.1716 11 20C11 20.8284 11.6716 21.5 12.5 21.5Z"
                        fill="currentColor"
                      />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AIsplitMailing;