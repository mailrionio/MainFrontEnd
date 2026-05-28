import { FaTimes } from "react-icons/fa";

interface PortalProps<T> {
  selectedItems: T[];
  deleteText: string;
  onDelete: () => void;
  isDeleting?: boolean;
  onClearSelection: () => void;
}

const Portalbar = <T,>({
  selectedItems,
  deleteText,
  onDelete,
  isDeleting = false,
  onClearSelection,
}: PortalProps<T>) => {
  const selectionCount = selectedItems.length;

  if (selectionCount === 0) {
    return null;
  }

  return (
    <div
      className={`
        fixed bottom-4 right-4 flex items-center gap-3 px-4 py-2 rounded-lg shadow-lg z-[1000]
        bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-200
        transition-all duration-200
      `}
    >
      {/* Selection Count */}
      <div className="font-bold text-sm">
        {selectionCount} Selected
      </div>

      {/* Delete Button */}
      <button
        onClick={onDelete}
        disabled={isDeleting}
        className={`
          px-3 py-1 rounded-md text-sm font-medium transition-all cursor-pointer
          bg-primary hover:bg-primary-dark text-white
          disabled:opacity-70 disabled:cursor-not-allowed
        `}
      >
        {isDeleting ? "Deleting..." : deleteText}
      </button>

      {/* Close Icon */}
      <button
        onClick={onClearSelection}
        className="p-1 rounded-full hover:bg-white/20 dark:hover:bg-black/20 transition-colors cursor-pointer"
        aria-label="Clear selection"
      >
        <FaTimes className="w-5 h-5 dark:text-white text-black" />
      </button>
    </div>
  );
};

export default Portalbar;