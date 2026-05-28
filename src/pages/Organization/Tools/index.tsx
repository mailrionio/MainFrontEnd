import { useOrganizationContext } from "@/context/OrganizationContext";
import GeneralModal from "@/components/GeneralModal";
import { Link, useNavigate } from "react-router-dom";
import { useUtil } from "@/context/UtilProvider";
import { useEffect, useState } from "react";
import "./tools.scss";

const Tools = () => {
  const [selected, setSelected] = useState<string>("SMTP");
  const { organization } = useOrganizationContext()
  const { setPageSearch } = useUtil()
  const navigate = useNavigate();

  useEffect(() => {
    setPageSearch({ content: "", show: false });
  }, []);

  const toolsList = [
    { id: 3, name: "Landing Pages", link: "/pages" },
    { id: 1, name: "SMTP", link: "/smtp" },
    { id: 2, name: "Cloud storage", link: "/cloud-storage" },
    // { id: 3, name: "AI chat", link: "/ai-chat" },
    {
      id: 4,
      name: "AI split testing mailing",
      link: `/organization/${organization}/ai-spliter`,
    },
    {
      id: 5,
      name: "Email scraping with keyword search",
      link: `/organization/${organization}/email-scrapper`,
    },
    {
      id: 6,
      name: "Email validation/Verifcation cleaning system",
      link: `/organization/${organization}/email-validation`,
    },
  ];

  return (
    <GeneralModal
      title={"Tools"}
      subTitle="A wide range of tool to use"
      width={"w-[90%] max-w-3xl"}
      height={"400px"}
      handleClose={() => navigate(-1)}
    >
      <div
        className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3 dark:text-gray-100"
      >
        {toolsList.map((item) => (
          <Link
            to={item.link}
            key={item.id}
            onClick={() => setSelected(item.name)}
            className={`flex items-center justify-center w-full text-center font-semibold text-base rounded-lg border 
              border-gray-300 dark:border-gray-600 p-10 gap-2 cursor-pointer transition duration-200 hover:bg-gray-100 
              dark:hover:bg-gray-700 ${selected === item.name ? "bg-primary text-white shadow-md" : ""}
            `}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </GeneralModal>
  );
};

export default Tools;
