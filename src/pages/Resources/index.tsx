import usePageMetadata from "@/components/UsePageMetadata";
import PageHeader from "@/components/PageHeader";
import Button from "@/components/Button";

interface resProps {
  id: number;
  title: string;
  description: string;
  btnText: string;
}

const resourcesData: resProps[] = [
  {
    id: 1,
    title: "Frequently Asked Questions?",
    description:
      "We’ve curated a list of the most common questions we have answered",
    btnText: "Read answered questions",
  },
  {
    id: 2,
    title: "Video Tutorials",
    description:
      "We have a simple documented and free to access app video guides!",
    btnText: "View Video Tutorials",
  },
  {
    id: 3,
    title: "Email us",
    description:
      "Can’t find the answer? We are here to help. Get in touch with us.",
    btnText: "Email us",
  },
];

const Resources = () => {
  usePageMetadata({
    title: "Resources and support ",
    description:
      "Use our carefully crafted tutorials to learn how to use our products.",
  });

  return (
    <div className="h-[calc(100dvh-80px)] mt-20 px-4 sm:px-6 lg:px-8 py-8 overflow-auto bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      <PageHeader title="Resources and Support" useBackArrow backLink={-1} />
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {resourcesData.map((tutorial) => (
          <div
            key={tutorial.id}
            className="flex flex-col gap-3 w-full bg-white dark:bg-gray-800 p-4 border border-gray-200 dark:border-gray-700 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
          >
            <h4 className="text-[16px] font-semibold text-gray-800 dark:text-gray-100">
              {tutorial.title}
            </h4>
            <p className="flex-1 text-sm text-gray-600 dark:text-gray-300">
              {tutorial.description}
            </p>
            <Button
              size="small"
              text={tutorial.btnText}
              className="px-6 whitespace-nowrap !m-0"
              arrIcon
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Resources;
