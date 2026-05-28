interface FilterOptionsProps {
  options: string[];
  activeOption: string;
  onOptionChange: (option: string) => void;
}

const FilterOptions = ({
  options,
  activeOption,
  onOptionChange,
}: FilterOptionsProps) => {
  return (
    <div className="w-max overflow-hidden md:w-full">
      <div className="flex">
        {options.map((option, index) => {
          const isActive = option.toLowerCase() === activeOption.toLowerCase();
          const isFirst = index === 0;
          const isLast = index === options.length - 1;

          return (
            <button
              key={option}
              onClick={() => onOptionChange(option)}
              className={`
                flex items-center justify-center text-center
                px-4 py-2.5 md:px-2
                text-sm font-medium leading-5 text-text-color dark:text-white/95
                border border-border-color dark:border-gray-600
                cursor-pointer transition-all duration-300
                ${isFirst ? "rounded-l-xl" : ""}
                ${isLast ? "rounded-r-xl" : ""}
                ${!isLast ? "border-r-0" : ""}
                ${isActive
                  ? "bg-primary text-white border-primary hover:text-white"
                  : "bg-transparent hover:text-primary hover:border-primary"
                }
                focus:outline-none focus:ring-2 focus:ring-primary/30
              `}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default FilterOptions;