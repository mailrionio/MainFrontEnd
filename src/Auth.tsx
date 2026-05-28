import { useAppContext } from "@/context/AppProvider";
import { Navigate, Outlet } from "react-router-dom";
import Sidebar from "./pages/Organization/Sidebar";
import TopNav from "./components/TopNav";
import { useState } from "react";

interface AuthenticatedProps {
  component: React.ComponentType<any>;
  authenticationPath?: string;
}

export const Authenticated: React.FC<AuthenticatedProps> = ({
  component: Component,
}) => {
  const { userToken: auth } = useAppContext();
  if (auth) {
    const redirect = localStorage.getItem("redirect");
    if (redirect) {
      const link = localStorage.getItem("redirect_link");
      return <Navigate to={link as string} replace />;
    } else {
      return <Navigate to="/organizations" replace />;
    }
  }

  return <Component />;
};

const PrivateRoute = () => {
  const { userToken: auth, setUserToken } = useAppContext();
  const [toggleSidebar, setToggleSidebar] = useState<boolean>(false);
  const currentPath = window.location.pathname;
  const queryString = window.location.search;
  const pathname = currentPath + queryString;
  if (!auth && auth !== "undefined") {
    const rememberMe = localStorage.getItem("rememberMe");
    const token = sessionStorage.getItem("userToken");
    if (!token) {
      sessionStorage.setItem("redirect", "true");
      sessionStorage.setItem("redirect_link", pathname);
      return <Navigate to="/login" replace />;
    } else {
      setUserToken(token);
    }
  }

  return (
    <>
      <TopNav openSidebar={() => setToggleSidebar(!toggleSidebar)} />

      <Sidebar
        toggleSidebar={toggleSidebar}
        closeSidebar={() => setToggleSidebar(!toggleSidebar)}
      >
        <Outlet />
      </Sidebar>
    </>
  );
};

interface OtherPrivateRouteProp {
  showTopNav?: boolean
}

export const OtherPrivateRoute: React.FC<OtherPrivateRouteProp> = ({ showTopNav }) => {
  const { userToken: auth, setUserToken } = useAppContext();
  const currentPath = window.location.pathname;
  const queryString = window.location.search;
  const pathname = currentPath + queryString;
  
  if (!auth && auth !== "undefined") {
    const token = sessionStorage.getItem("userToken");
    if (!token) {
      sessionStorage.setItem("redirect", "true");
      sessionStorage.setItem("redirect_link", pathname);
      return <Navigate to="/login" replace />;
    } else {
      setUserToken(token);
    }
  }

  // If we still don't have auth after checking localStorage, redirect to login
  if (!auth) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      {showTopNav && <TopNav
        openSidebar={() => {
          // Remove the problematic reload - just update the URL state
          window.history.replaceState(
            {},
            "",
            `${window.location.pathname}?openSidebar=true`
          );
        }}
      />}

      <Outlet />
    </>
  );
};

export default PrivateRoute;
