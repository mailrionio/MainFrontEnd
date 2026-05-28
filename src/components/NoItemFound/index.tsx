import { useUtil } from "@/context/UtilProvider";

interface Props {
  content: string;
}

const NoItemFound = ({ content }: Props) => {
  const { theme } = useUtil();

  return (
    <div
      data-theme={theme}
      className="flex items-center justify-center h-[50vh] px-4"
    >
      <h3 className="text-2xl font-semibold text-gray-600 dark:text-gray-400">
        {content}
      </h3>
    </div>
  );
};

export default NoItemFound;