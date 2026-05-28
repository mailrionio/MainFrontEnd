import { deleteListContactAPI } from "@/services/listManagement/list-api";
import { FiCheckCircle, FiXCircle } from "react-icons/fi";
import ButtonSpinner from "@/components/ButtonSpiner";
import { useState } from "react";
import { useParams } from "react-router-dom";

const Unsubscribe = () => {
    const { listId, contactId } = useParams();
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleUnsubscribe = async () => {
        try {
            if (!listId || !contactId) {
                setStatus("error");
                return;
            }
            setStatus("loading");
            await deleteListContactAPI(listId, contactId);
            setStatus("success");
        } catch (error) {
            console.error("Unsubscribe error:", error);
            setStatus("error");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
            <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center border border-gray-100 dark:border-gray-700">
                {status === "idle" && (
                    <div className="flex flex-col items-center">
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                            Unsubscribe from Mailing List
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">
                            Are you sure you want to unsubscribe? You will no longer receive emails from this list.
                        </p>
                        <button
                            onClick={handleUnsubscribe}
                            className="w-full bg-red-500 hover:bg-red-600 focus:ring-4 focus:ring-red-200 dark:focus:ring-red-900 text-white font-semibold py-3 px-4 rounded-xl transition duration-200"
                        >
                            Yes, Unsubscribe Me
                        </button>
                    </div>
                )}

                {status === "loading" && (
                    <div className="flex flex-col items-center">
                        <ButtonSpinner />
                        <h2 className="mt-4 text-xl font-semibold text-gray-800 dark:text-gray-200">
                            Processing your request...
                        </h2>
                        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                            Please wait while we remove you from our mailing list.
                        </p>
                    </div>
                )}

                {status === "success" && (
                    <div className="flex flex-col items-center">
                        <FiCheckCircle className="w-16 h-16 text-green-500 mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
                            Unsubscribed Successfully
                        </h2>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">
                            You will no longer receive emails from this list. We're sorry to see you go!
                        </p>
                    </div>
                )}

                {status === "error" && (
                    <div className="flex flex-col items-center">
                        <FiXCircle className="w-16 h-16 text-red-500 mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
                            Unsubscribe Failed
                        </h2>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">
                            We couldn't process your request. The link might be invalid or expired.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Unsubscribe;
