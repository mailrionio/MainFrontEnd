import HeadingEffect from "@/components/TransitionEffects/Heading";
import { InitPasswordReset } from "./InitPasswordReset";
import { ChooseNewPassword } from "./NewPassword";
import { Link } from "react-router-dom";
import { useState } from "react";
import { EnterOTP } from "./Otp";
import { BsArrowLeft } from "react-icons/bs";

const ResetPassword = () => {
  const [currentPage, setCurrentPage] = useState("init");

  const componentToRender = () => {
    switch (currentPage) {
      case "verify-otp":
        return <EnterOTP activePage={(active) => setCurrentPage(active)} />;
      case "create-new-password":
        return <ChooseNewPassword />;
      default:
        return (
          <InitPasswordReset activePage={(active) => setCurrentPage(active)} />
        );
    }
  };

  return (
    <div className="h-dvh bg-gray-50 dark:bg-gray-800">
      <div className="relative flex h-full p-8 gap-8">
        {/* ResetPassword Form */}
        <div className="w-full lg:w-1/2 mx-auto flex flex-col justify-center items-center p-2 sm:p-4">
          <div className="w-full max-w-md rounded-3xl shadow-xl bg-white dark:bg-gray-700">
            <div className="relative px-6 py-4 sm:py-12 sm:px-12">
              {/* Go Back */}
              {currentPage === "init" && <Link to="/login" className="absolute top-5 left-10 flex gap-1 items-center hover:text-primary text-gray-500 dark:text-gray-200 cursor-pointer text-xs">
                <BsArrowLeft />
                Go Back
              </Link>}

              {/* Mobile logo */}
              <div className="mb-4 flex justify-center">
                <Link to="/" className="inline-flex items-center gap-2 mb-4">
                  <img
                    src="/Mailrion/Logo-main.png"
                    alt="Mailrion Logo"
                    className="h-5"
                  />
                </Link>
              </div>

              {/* ResetPassword form */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <HeadingEffect>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                      Reset your password
                    </h1>
                  </HeadingEffect>
                </div>

                {componentToRender()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
