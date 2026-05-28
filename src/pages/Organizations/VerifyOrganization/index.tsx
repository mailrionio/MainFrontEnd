import { useVerifyDomain } from "@/services/organization/use-organization";

import { handleCopy } from "@/helpers";
import { useState } from "react";
import { FaArrowRight, FaCopy } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import warningIcon from "@/assets//warning.svg";
import Button from "@/components/Button";
import GeneralModal from "@/components/GeneralModal";
import "./verify-organization.scss";
import { toast } from "sonner";
import { MdVerified } from "react-icons/md";

interface props {
  handleclose: () => void;
  orgID: string;
  domain: string;
}

const VerifyOrganization = ({ handleclose, orgID, domain }: props) => {
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [verified, setVerified] = useState<boolean>(false);
  const verifyDomainMutation = useVerifyDomain();
  const navigate = useNavigate();

  const Verifying = () => {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <div className="animate-spin text-primary mb-4 w-10 h-10 border-4 border-t-transparent border-primary rounded-full"></div>
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
          Verifying...
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Please wait while we verify your domain
        </p>
      </div>
    );
  };

  const Verified = () => {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <MdVerified className="text-primary w-16 h-16 mb-4" />
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
          Verified
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Your organization has been successfully verified.
        </p>
        <button
          onClick={() => navigate(`/organization/${orgID}/dashboard`)}
          className="flex items-center justify-center gap-2 px-6 py-2 rounded-md text-white bg-primary hover:bg-primary-dark transition-all"
        >
          Continue <FaArrowRight />
        </button>
      </div>
    );
  };

  const handleVerifyDomain = () => {
    setIsVerifying(true);
    verifyDomainMutation.mutate(domain, {
      onSuccess: (res) => {
        if (res && res.status === 200 && res.data?.message !== "not verified") {
          setIsVerifying(false);
          setVerified(true);
          toast.success(res.data?.message);
        } else if (res.data?.message === "not verified") {
          setIsVerifying(false);
          toast.error(
            `${domain} not verified, please review your configuration`
          );
          handleclose();
        }
      },
      onError: () => {
        setIsVerifying(false);
        toast.error("Error verifying domain");
        handleclose();
      },
    });
  };

  return (
    <GeneralModal
      title="Verify organization domain"
      width="1000px"
      height="600px"
      handleClose={handleclose}
    >
      <div className="verify-org border-t border-gray-200 dark:border-gray-700 p-4 md:p-6 text-gray-800 dark:text-gray-200">
        {isVerifying && <Verifying />}
        {verified && <Verified />}

        <div className="flex items-start md:items-center gap-3 my-4">
          <img
            src={warningIcon}
            alt="Warning"
            className="w-6 h-6 shrink-0"
          />
          <p className="text-primary font-medium text-base leading-5">
            To verify your organization’s domain, kindly fill the MX Record with
            these details at your domain registrar service provider.
          </p>
        </div>

        <form className="inputs space-y-8">
          {/* MX Record */}
          <div className="box flex flex-col mt-6">
            <h3 className="text-lg font-semibold mb-2">
              Mail Exchanger (MX) Records
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Please add the below MX Record in your DNS manager to receive
              emails in MailRion
            </p>
            <div className="overflow-x-auto rounded-md border border-gray-300 dark:border-gray-700 dark:bg-gray-700">
              <table className="w-full border-collapse text-sm">
                <thead className="bg-primary text-white">
                  <tr>
                    <th className="py-3 px-4 text-left font-medium">
                      Record type
                    </th>
                    <th className="py-3 px-4 text-left font-medium">Host</th>
                    <th className="py-3 px-4 text-left font-medium">
                      Priority
                    </th>
                    <th className="py-3 px-4 text-left font-medium">Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <td className="py-3 px-4 font-medium">MX</td>
                    <td className="py-3 px-4">@</td>
                    <td className="py-3 px-4">10</td>
                    <td className="py-3 px-4 flex items-center">
                      box.mailrion.com
                      <span
                        onClick={() => handleCopy("box.mailrion.com")}
                        className="ml-3 text-primary cursor-pointer hover:text-primary-dark"
                      >
                        <FaCopy />
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SPF Record */}
          <div className="box flex flex-col mt-6">
            <h3 className="text-lg font-semibold mb-2">
              Sender Policy Framework (SPF)
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              SPF is an authentication mechanism that helps in identifying the
              IP address permitted to send emails using the domain name.
            </p>
            <div className="overflow-x-auto rounded-md border border-gray-300 dark:border-gray-700 dark:bg-gray-700">
              <table className="w-full border-collapse text-sm">
                <thead className="bg-primary text-white">
                  <tr>
                    <th className="py-3 px-4 text-left font-medium">
                      Record type
                    </th>
                    <th className="py-3 px-4 text-left font-medium">Host</th>
                    <th className="py-3 px-4 text-left font-medium">
                      Priority
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <td className="py-3 px-4 font-medium">TXT</td>
                    <td className="py-3 px-4">@</td>
                    <td className="py-3 px-4 break-all">
                      v=spf1 a mx include:box.mailrion.com -all
                      <span
                        onClick={() =>
                          handleCopy(
                            "v=spf1 a mx include:box.mailrion.com -all"
                          )
                        }
                        className="ml-3 text-primary cursor-pointer hover:text-primary-dark"
                      >
                        <FaCopy />
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* DKIM Record */}
          <div className="box flex flex-col mt-6">
            <h3 className="text-lg font-semibold mb-2">
              DomainKeys Identified Mail (DKIM)
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              DKIM is an authentication mechanism that helps in identifying the
              IP address permitted to send emails using the domain name.
            </p>
            <div className="overflow-x-auto rounded-md border border-gray-300 dark:border-gray-700 dark:bg-gray-700">
              <table className="w-full border-collapse text-sm">
                <thead className="bg-primary text-white">
                  <tr>
                    <th className="py-3 px-4 text-left font-medium">
                      Record type
                    </th>
                    <th className="py-3 px-4 text-left font-medium">
                      Host/Name
                    </th>
                    <th className="py-3 px-4 text-left font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <td className="py-3 px-4 font-medium">TXT</td>
                    <td className="py-3 px-4 break-all">
                      mail._domainkey.{domain}
                      <span
                        onClick={() => handleCopy(`mail._domainkey.${domain}`)}
                        className="ml-3 text-primary cursor-pointer hover:text-primary-dark"
                      >
                        <FaCopy />
                      </span>
                    </td>
                    <td className="py-3 px-4 break-all">
                      v=DKIM1; h=sha256; k=rsa; s=email;
                      p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAuYxRyJUe3bmCHrXq27hH4HBralbkFGh0gJf5025GHgQ+0g8JSXf/24Ly7KB+K21bucVSsARfJNm/znzXDXq+MKoheeZG0OWYwc/EXrM0DnEZV8wMljfbw2lZTSil8lfGZX0wOMvzEdRmnKuFiwCYNOLxOL3ML3QbGWselP8uEFUZxTlPOurNJICLJUgOMOnUKNr42+8QvH11T/6qZgsf3qV1+V8oNInh+aVX/ZWKLL34/ulCbzdTV4ipyDhgq0Kh9DAdU1xq+sOKXkrK5CIak0TtjhZRf/OmKp2yenyRrPiQq1Grk+GROjYO5Lw5mtrpdhlP1PGJzfpFJInEmIyqjwIDAQAB
                      <span
                        onClick={() =>
                          handleCopy(
                            "v=DKIM1; h=sha256; k=rsa; s=email; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAuYxRyJUe3bmCHrXq27hH4HBralbkFGh0gJf5025GHgQ+0g8JSXf/24Ly7KB+K21bucVSsARfJNm/znzXDXq+MKoheeZG0OWYwc/EXrM0DnEZV8wMljfbw2lZTSil8lfGZX0wOMvzEdRmnKuFiwCYNOLxOL3ML3QbGWselP8uEFUZxTlPOurNJICLJUgOMOnUKNr42+8QvH11T/6qZgsf3qV1+V8oNInh+aVX/ZWKLL34/ulCbzdTV4ipyDhgq0Kh9DAdU1xq+sOKXkrK5CIak0TtjhZRf/OmKp2yenyRrPiQq1Grk+GROjYO5Lw5mtrpdhlP1PGJzfpFJInEmIyqjwIDAQAB"
                          )
                        }
                        className="ml-3 text-primary cursor-pointer hover:text-primary-dark"
                      >
                        <FaCopy />
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-center">
            <div className="flex items-center gap-1">
              <Button
                text="Cancel"
                variant="outline"
                type="button"
                onClick={handleclose}
              />

              <Button
                text={isVerifying ? "Verifying..." : "Verify"}
                className="px-3"
                type="submit"
                onClick={handleVerifyDomain}
                loading={isVerifying}
              />
            </div>
          </div>
        </form>
      </div>
    </GeneralModal>
  );
};

export default VerifyOrganization;
