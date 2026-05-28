import { useLocation, useNavigate } from "react-router-dom";
import usePageMetadata from "@/components/UsePageMetadata";
import { useUser } from "@/context/AppProvider";
import { useEffect, useState } from "react";
import AllFiles from "./AllFiles";
import Sidebar from "./Sidebar";
import Trashed from "./Trashed";

const CloudStorage = () => {
  usePageMetadata({
    title: `Cloud Storage | Mailrion`,
    description: "Manage all your storage files here",
  });
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const checkpoint = query.get("checkpoint");
  const topbarQuery = query.get("openSidebar");
  const [toggleSidebar, setToggleSidebar] = useState<boolean>(
    Boolean(topbarQuery)
  );
  const { userToken } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    // Sync sidebar state with URL query parameter
    setToggleSidebar(topbarQuery === "true");
  }, [topbarQuery]);

  const closeSidebar = () => {
    // Remove openSidebar parameter while preserving other query parameters (like checkpoint)
    const searchParams = new URLSearchParams(location.search);
    searchParams.delete("openSidebar");
    const newQuery = searchParams.toString();
    const newPath = `${location.pathname}${newQuery ? `?${newQuery}` : ""}`;
    window.history.replaceState({}, "", newPath);
    setToggleSidebar(false);
  };

  const componentToRender = () => {
    switch (checkpoint) {
      case "all-files":
        return <AllFiles />;
      case "trash":
        return <Trashed />;
      default:
        return <AllFiles />;
    }
  };

  useEffect(() => {
    if (!userToken) {
      navigate("/login");
    }
  }, [userToken, navigate]);

  return (
    <div className="cloudStorage">
      <Sidebar closeSidebar={closeSidebar} toggleSidebar={toggleSidebar}>
        <> {componentToRender()}</>
      </Sidebar>
    </div>
  );
};

export default CloudStorage;
