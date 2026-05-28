import { CreateLandingPageResponse } from "@/services/landingPage/landingPage-interfaces";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { TemplateData, templateData } from "@/templates";
import { MdKeyboardBackspace } from "react-icons/md";
import {
  useCreateLandingPage,
  useCreateLandingPageDetails,
} from "@/services/landingPage/use-landingPage";
import { PiNoteBlankThin } from "react-icons/pi";
import { useUtil } from "@/context/UtilProvider";
import { FcTemplate } from "react-icons/fc";
import { FiSearch } from "react-icons/fi";
import { useRef, useState } from "react";
import { cn } from "@/helpers/utils";
import Button from "../Button";

const DesignWebsiteOptions = () => {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const allTemplates = "All Templates";
  const categoryParam = params.get("category") || allTemplates;
  const inputRef = useRef<HTMLInputElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isScrollLimit, setIsScrollLimit] = useState(false);
  const { mutateAsync } = useCreateLandingPage();
  const { mutateAsync: createPageDetails } = useCreateLandingPageDetails();
  const [isLoading, setIsLoading] = useState(false);
  const { pageId } = useParams();
  const {
    initPage,
    setInitPage,
    pageName,
    setIsCampaign,
    setTemplate,
    setToggleStep,
  } = useUtil();

  const handleGoBack = () => {
    if (!initPage) {
      setInitPage(true);
      return;
    }

    navigate(`/pages/${pageId}`);
  };

  const handleOnScroll = () => {
    if (containerRef.current) {
      setIsScrollLimit(containerRef.current.scrollTop >= 180);
    }
  };

  const createPage = async (category?: string, label?: string) => {
    setIsLoading(true);
    if (!pageName?.trim()) {
      setIsLoading(false);
      return;
    }

    const resp = await mutateAsync(pageName.trim());
    if ("success" in resp && !resp.success) {
      setIsLoading(false);
      return;
    }

    const page = (resp as CreateLandingPageResponse)?.Pages;
    const pageId = page?.id;
    if (!page?.attributes) {
      setIsLoading(false);
      return;
    }

    const fetchedPlaceholderImg = await fetch("/placeholder.png");
    const placeholderImg = await fetchedPlaceholderImg.blob();
    const screenshot = new File([placeholderImg], "screenshot.png", {
      type: "image/png",
    });

    const payload = {
      pageId,
      canvasData: { styles: [], scripts: [] },
      assets: [{ type: "", src: "", unitDim: "", height: 0, width: 0 }],
      styles: [],
      pages: [{ frames: [{ component: [{}], id: "" }], type: "", id: "" }],
      content: { html: "", css: "" },
      symbols: [],
      dataSources: [],
      screenshot,
    };

    const data = await createPageDetails(payload);
    if (!data.Pages) {
      setIsLoading(false);
      return;
    }

    setToggleStep(1);
    setIsCampaign(false);
    localStorage.setItem("initialized", "true");
    localStorage.setItem("pageName", pageName);

    if (!category && !label) setTemplate({ category: null, label: null });

    if (category && label && !initPage) {
      localStorage.setItem("category", JSON.stringify(category));
      localStorage.setItem("label", JSON.stringify(label));
      setTemplate({ category, label });
    }

    navigate(`/editor/page/${data.Pages.attributes.pageId}`);
    setIsLoading(false);

    // Reset the Steps
    if (!initPage) {
      setInitPage(true);
    }
  };

  const activateInput = () => inputRef.current?.focus();

  const handleOnCategoryClick = (item: string) => {
    setParams({ category: item });
  };

  const filteredTemplateData = () => {
    if (categoryParam === allTemplates) {
      return Object.keys(templateData) as (keyof TemplateData)[];
    }
    return (Object.keys(templateData) as (keyof TemplateData)[]).filter(
      (k) => k.toLowerCase() === categoryParam.toLowerCase()
    );
  };

  const moveToSecondStep = () => {
    setInitPage(false);
  };

  const navigateToPreview = (category: string, label: string) => {
    navigate(`/editor/${category}/${label}?currentPage=${pageId}`);
  };

  const stepOne = () => (
    <div className="flex flex-col items-center justify-center">
      <h2 className="text-center mb-8 text-2xl font-medium">
        How would you like to design your Landing Page?
      </h2>

      <div className="flex gap-6 max-sm:flex-col max-sm:items-center">
        {/* Blank Card */}
        <div className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 shadow-sm flex w-96 max-w-[95%] h-72 flex-col items-center justify-center gap-3 p-6 rounded-lg">
          <PiNoteBlankThin size={50} />
          <h4 className="text-lg font-medium">Create a Blank Design</h4>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            Start your website design from scratch
          </p>
          <Button
            text={isLoading ? "Creating Page..." : "Create Blank Design"}
            onClick={() => createPage()}
            disabled={isLoading || !pageName}
            className={`py-3 px-5`}
          />
        </div>

        {/* Template Card */}
        <div className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 shadow-sm flex w-96 max-w-[95%] h-72 flex-col items-center justify-center gap-3 p-6 rounded-lg">
          <FcTemplate size={50} />
          <h4 className="text-lg font-medium">Customize a Template</h4>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            Browse designs, then select one to customize
          </p>
          <Button
            text="Select a Template"
            onClick={moveToSecondStep}
            className={`py-3 px-5`}
          />
        </div>
      </div>
    </div>
  );

  const stepTwo = () => (
    <div className="block">
      <h2 className="text-center mb-6 text-2xl font-medium">
        Select the Landing Page Template You Like
      </h2>

      {/* Search */}
      <div className="flex items-center mx-auto gap-2.5 w-[33rem] max-w-[90%] px-4 py-2 rounded-full bg-white dark:bg-gray-700 outline-1 outline-gray-400 hover:outline-primary focus-within:outline-2 focus-within:outline-primary transition-all">
        <FiSearch
          size={25}
          className="text-gray-400 hover:text-primary cursor-pointer"
          onClick={activateInput}
        />
        <input
          ref={inputRef}
          type="text"
          placeholder="Search for template..."
          className="w-full font-medium text-lg placeholder:text-gray-400 outline-none border-none ring-0 bg-transparent"
        />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mt-8 pt-4 pb-2 border-t border-b border-gray-400 dark:border-gray-600">
        {[allTemplates, ...filteredTemplateData()].map((item) => (
          <p
            key={item}
            onClick={() => handleOnCategoryClick(item)}
            className={`
              border-b border-b-transparent dark:border-b-transparent border-r border-gray-400 dark:border-gray-600
              px-3 cursor-pointer transition-colors
              ${
                categoryParam === item
                  ? "text-primary underline decoration-2 underline-offset-[7px]"
                  : "hover:text-primary"
              }
            `}
          >
            {item}
          </p>
        ))}
      </div>

      {/* Templates */}
      <div className="px-2 pb-4">
        {filteredTemplateData().map((category) => (
          <section key={category} className="mt-8">
            {categoryParam === allTemplates && (
              <h3 className="font-normal mb-4 pb-2 border-b border-gray-400 dark:border-gray-600">
                {category}
              </h3>
            )}

            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-15 gap-y-9 list-none p-0">
              {Object.entries(templateData[category]).map(
                ([key, { media, label }]) => (
                  <li
                    key={key}
                    className="group w-full border border-gray-300 dark:border-gray-600 rounded-[18px] overflow-hidden hover:border-primary transition-colors"
                  >
                    <div className="relative aspect-video overflow-hidden rounded-[15px]">
                      <img
                        src={media}
                        alt={label}
                        className="w-full h-full object-cover"
                      />

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity duration-200 translate-y-full group-hover:translate-y-0" />

                      {/* Buttons */}
                      <div className="absolute inset-0 w-[80%] lg:w-1/2 mx-auto flex flex-col items-center justify-center gap-2.5 opacity-0 group-hover:opacity-100 transition-all duration-200 -translate-y-1/2 group-hover:translate-y-0">
                        <Button
                          variant="outline"
                          text={"View"}
                          fullWidth
                          onClick={() => navigateToPreview(category, label)}
                          loading={isLoading || !pageName}
                          className={`!rounded-full border-white/90 text-white/90`}
                        />

                        <Button
                          text={isLoading || !pageName ? "Editing..." : "Edit"}
                          fullWidth
                          onClick={() => createPage(category, label)}
                          loading={isLoading || !pageName}
                          className={`!rounded-full`}
                        />
                      </div>
                    </div>

                    <p className="mt-2 text-center text-sm font-medium">
                      {label}
                    </p>
                  </li>
                )
              )}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );

  return (
    <div
      ref={containerRef}
      onScroll={handleOnScroll}
      className={cn(
        "h-[calc(100dvh-80px)] mt-20 px-4 sm:px-6 lg:px-8 pt-28 pb-8 overflow-auto bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100",
        !initPage && "pt-12 md:pt-8"
      )}
    >
      {/* Back button – sticky when scrolled */}
      <div
        onClick={handleGoBack}
        className={`
          fixed top-24 left-5 z-10 flex items-center gap-0.5 px-2 py-1
          rounded-xl cursor-pointer group
          ${isScrollLimit ? "bg-white dark:bg-gray-700 shadow-md" : ""}
        `}
      >
        <MdKeyboardBackspace className="transition-transform group-hover:-translate-x-1" />
        <p className="ml-1">Back</p>
      </div>

      <div className="max-w-7xl mx-auto">
        {initPage ? stepOne() : stepTwo()}
      </div>
    </div>
  );
};

export default DesignWebsiteOptions;
