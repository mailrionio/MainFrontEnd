import { useDeleteLandingPage } from "@/services/landingPage/use-landingPage";
import { IPages } from "@/services/landingPage/landingPage-interfaces";
import GeneralModal from "@/components/GeneralModal";
import {
  useDeleteSubdomain,
  useGetUserSubdomains,
} from "@/services/subdomain/use-subdomain";
import Button from "@/components/Button";
import {
  IndexedDBCrud,
  IPageIndexedDB,
  dbOptions,
} from "@/helpers/indexedbd.helper";
import { FC } from "react";

interface Props {
  handleClose: () => void;
  page: IPages | undefined;
}

const DeleteLandingPage: FC<Props> = ({ handleClose, page }) => {
  const { mutateAsync, isPending: isLoading } = useDeleteLandingPage();
  const { mutateAsync: deleteSubdomainAsync } = useDeleteSubdomain();
  const { data: subdomainsData } = useGetUserSubdomains();

  const handleOnYesClick = async () => {
    try {
      if (page) {
        const { pageId } = page;

        await mutateAsync(pageId);

        // Delete Related Published Subdomain
        if (subdomainsData && subdomainsData.subdomain) {
          const sub = subdomainsData.subdomain.find(
            (item) => item.attributes.pageId === pageId
          );
          if (sub) {
            await deleteSubdomainAsync(sub.attributes.subdomain);
          }
        }

        // Initialize the IndexedDB class for `Page` type
        const pageDB = new IndexedDBCrud<IPageIndexedDB>(dbOptions);

        // Delete a page by key
        await pageDB.delete(`mlrPage-${pageId}`);

        // Clear session storage keys related to pages
        Object.keys(sessionStorage).forEach((key) => {
          if (key.startsWith("pages-") || key.startsWith("meta-")) {
            sessionStorage.removeItem(key);
          }
        });

        handleClose();
      }
    } catch (error) {
      console.error("Error occurred when deleting ", error);
    }
  };

  return (
    <GeneralModal
      title="Delete Page"
      subTitle=""
      width="400px"
      height="auto"
      handleClose={handleClose}
    >
      <p className="py-3 text-sm text-center text-gray-800 dark:text-gray-200">
        {`Are you sure you want to delete "${page?.pageName}"?`}
      </p>

      <div className="flex justify-center items-center gap-2 mt-2">
        {/* Cancel / No Button */}
        <Button
          className="px-6"
          variant="outline"
          text="No"
          onClick={handleClose}
        />

        {/* Confirm / Yes Button */}
        <Button
          className="px-6"
          text={isLoading ? "Deleting..." : "Yes"}
          onClick={handleOnYesClick}
          disabled={isLoading}
        />
      </div>
    </GeneralModal>
  );
};

export default DeleteLandingPage;
