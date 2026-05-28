import { useOrganizationContext } from "@/context/OrganizationContext";
import { useAdminComposeMail } from "@/services/mailbox/use-mailbox";
import { AiOutlineDelete, AiOutlinePrinter } from "react-icons/ai";
import { useMailingContext } from "@/context/MailingContext";
import usePageMetadata from "@/components/UsePageMetadata";
import ButtonSpinner from "@/components/ButtonSpiner";
import GeneralModal from "@/components/GeneralModal";
import downloadIcon from "@/assets/download.svg";
import { IoIosArrowBack } from "react-icons/io";
import PrintPage from "@/components/PrintPage";
import TextEditor from "@/components/TextEditor";
import { useState, useEffect } from "react";
import { MdClose } from "react-icons/md";
import fileIcon from "@/assets/file.svg";
import Button from "@/components/Button";
import ReplyPortal from "../ReplyPortal";
import { toast } from "sonner";
import "./mail-content.scss";
import {
  dateWithTime,
  extractEmail,
  extractName,
  getFirstLetters,
  sanitizeHTMLImages,
} from "@/helpers";

type Props = {
  mailContent: any;
  mailboxTitle: string;
  startReading: boolean;
  deleteMail: () => void;
  startDeleting: boolean;
  flagMail: () => void;
  unFlagMail: () => void;
  isFlagged: boolean;
  refetch: () => void;
};

function MailContent({
  mailContent,
  mailboxTitle,
  deleteMail,
  startDeleting,
  refetch,
}: // isFlagged,
  // startReading,
  Props) {
  const [startReplying, setStartReplying] = useState<boolean>(false);
  const [showForward, setShowForward] = useState<boolean>(false);
  const [fwdTo, setFwdTo] = useState<string[]>([]);
  const [fwdBody, setFwdBody] = useState("");
  const [curEmail, setCurEmail] = useState<string>("");
  const {
    selectedOrganization: { id, primaryMember },
  } = useOrganizationContext();
  const { startReading, setStartReading } = useMailingContext();
  const { mutateAsync: adminComposeMail, isPending } = useAdminComposeMail();

  // Initialize fwdBody when forward modal opens
  useEffect(() => {
    if (showForward && mailContent?.body) {
      setFwdBody(mailContent.body);
    }
  }, [showForward, mailContent?.body]);

  function ReplyMail() {
    setStartReplying((prev) => !prev);
  }

  const PrintMail = () => {
    window.print();
  };

  usePageMetadata({
    title: mailContent?.subject ?? "Read Mail",
    description: "View mail content",
  });

  const pTag = document.querySelectorAll("p");
  for (const p in pTag) {
    const paragraph = pTag[p] as HTMLElement;
    if (
      paragraph.textContent &&
      paragraph.textContent.includes(`style="max-width:100%">`)
    ) {
      paragraph.style.display = "none";
    }
  }
  const aTags = document.querySelectorAll("a");
  for (const a in aTags) {
    const aTag = aTags[a] as HTMLElement;
    if (
      aTag.textContent &&
      aTag.textContent.includes(
        "Unlicensed copy of the Froala Editor. Use it legally by purchasing a license."
      )
    ) {
      aTag.style.display = "none";
    }
  }

  const handleFwdMail = async () => {
    // setShowForward(false);
    if (fwdTo.length === 0) {
      toast.warning("Please enter a valid email address then seperate with a comma");
      return;
    } else {
      const attachments: File[] = [];
      for (let i = 0; i < (mailContent?.attachments?.length || 0); i++) {
        const att = mailContent?.attachments[i];
        const fileType = att.name.split(".").pop();
        const blob = new Blob([att], { type: `application/${fileType}` });
        const file = new File([blob], att.name, {
          type: `application/${fileType}`,
        });
        attachments.push(file);
      }
      try {
        if (!fwdBody) return;
        const res = await adminComposeMail({
          orgID: id as string,
          userID: primaryMember.id,
          mail: {
            to: fwdTo,
            subject: `Fwd: ${mailContent.subject}`,
            message: fwdBody,
            attachment: attachments,
          },
        });
        if (res?.message) {
          setShowForward(false);
        }
      } catch (error) {
        // errors are toasted in hook
      }
    }
  };

  const ForwardMail = () => {
    return (
      <GeneralModal
        title={`Fwd: ${mailContent.subject}`}
        handleClose={() => setShowForward(false)}
        maxWidth="max-w-lg"
      >
        <div className="flex flex-col h-full mt-4 text-gray-800">
          {/* To field */}
          <div className="flex flex-wrap items-center w-full rounded-md mb-4">
            <label
              htmlFor="to"
              className="text-sm font-medium mr-2 dark:text-white"
            >
              To:
            </label>
            {fwdTo.map((email) => (
              <div
                key={email}
                className="flex items-center bg-primary text-white rounded px-2 py-1 mr-2"
              >
                <span className="text-sm">{email}</span>
                <button
                  type="button"
                  onClick={() =>
                    setFwdTo((prev) => prev.filter((e) => e !== email))
                  }
                  className="ml-2 bg-black text-white rounded-full w-4 h-4 flex items-center justify-center text-xs cursor-pointer"
                >
                  <MdClose />
                </button>
              </div>
            ))}
            <input
              type="text"
              name="to"
              placeholder="Separate multiple emails with comma"
              value={curEmail}
              onChange={(e) => setCurEmail(e.target.value)}
              onKeyDown={(e: React.KeyboardEvent) => {
                if (e.key === "Enter" || e.key === ",") {
                  e.preventDefault();
                  if (curEmail.trim() !== "") {
                    setFwdTo((prev) => [...prev, curEmail]);
                    setCurEmail("");
                  }
                }
              }}
              autoFocus
              className="flex-1 min-w-[150px] outline-none border-none bg-transparent text-sm p-1 dark:text-white focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="small"
                text="Cancel"
                className="px-4"
                onClick={() => setShowForward(false)}
                disabled={isPending}
              />
              <Button
                text={isPending ? "Sending..." : "Send"}
                size="small"
                onClick={handleFwdMail}
                loading={isPending}
                className="px-4"
              />
            </div>
          </div>

          {/* Forwarded Info */}
          <div className="border-b border-gray-300 dark:border-gray-600 pb-3 mb-3 text-sm text-gray-600">
            <p className="font-medium text-gray-700">
              --------- Forwarded message ---------
            </p>
            <p>
              <span className="font-semibold">From:</span> {mailContent.from}
            </p>
            <p>
              <span className="font-semibold">Date:</span>{" "}
              {dateWithTime(mailContent.date)}
            </p>
            <p>
              <span className="font-semibold">Subject:</span>{" "}
              {mailContent.subject}
            </p>
            <p>
              <span className="font-semibold">To:</span> {mailContent.to[0]}
            </p>
          </div>

          {/* Message Body */}
          {mailContent?.body && (
            <TextEditor
              onChange={(content) => setFwdBody(content)}
              value={mailContent.body}
              readOnly
              minHeight="20vh"
              placeholder="Seperate multiple emails with comma"
            />
          )}

          {/* Attachments */}
          {mailContent.attachments && mailContent.attachments.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {mailContent.attachments.map((file: any) => (
                <div
                  key={file.name}
                  className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 w-max"
                >
                  <img src={fileIcon} alt="file" className="w-5 h-5" />
                  <p className="text-sm">{file.name}</p>
                  <img
                    src={downloadIcon}
                    alt="download"
                    className="w-5 h-5 cursor-pointer"
                    onClick={() => window.open(file.url, "_blank")}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </GeneralModal>
    );
  };

  return (
    <div
      className={`xl:static absolute top-0 right-0 bg-white dark:bg-gray-800 ${!startReading ? "hidden" : "block"
        } w-full h-full`}
    >
      {showForward && <ForwardMail />}

      <div className="back-btn-wrapper block xl:hidden border-b border-gray-200 dark:border-gray-600">
        <div
          className="back-btn dont-print flex items-center gap-3 px-4 py-1.5 cursor-pointer"
          onClick={() => setStartReading(false)}
        >
          <IoIosArrowBack className="text-2xl text-primary" />
          <h3 className="text-lg font-semibold"> {mailboxTitle} </h3>
        </div>
      </div>

      {!mailContent?.uid ? (
        <div className="mailContent__empty flex items-center justify-center h-[60vh]">
          <h3 className="text-base font-medium text-gray-600">
            Select mail to view the content.
          </h3>
        </div>
      ) : (
        <>
          <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-600 flex-wrap flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="mailContent__header__title">
              <h3 className="subject text-lg md:text-xl font-semibold text-gray-900">
                {mailContent?.subject}
              </h3>
              <p className="date text-sm text-gray-500 mt-1">
                {dateWithTime(mailContent?.date)}
              </p>
            </div>

            <div className="border border-gray-200 dark:border-gray-600 flex items-center justify-center w-max h-10 rounded-[10px] gap-2">
              <button
                className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-primary transition border-none bg-transparent cursor-pointer"
                onClick={ReplyMail}
              >
                {/* Reply icon (svg kept as-is) */}
                <svg
                  width="15"
                  height="16"
                  viewBox="0 0 15 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="mr-1"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M6.06694 2.55806C6.311 2.80214 6.311 3.19786 6.06694 3.44194L4.00888 5.5H7.5C10.2614 5.5 12.5 7.73858 12.5 10.5V13C12.5 13.3452 12.2202 13.625 11.875 13.625C11.5298 13.625 11.25 13.3452 11.25 13V10.5C11.25 8.42896 9.57106 6.75 7.5 6.75H4.00888L6.06694 8.80808C6.311 9.05214 6.311 9.44789 6.06694 9.69196C5.82286 9.93602 5.42714 9.93602 5.18306 9.69196L2.05806 6.56694C1.81398 6.32286 1.81398 5.92714 2.05806 5.68306L5.18306 2.55806C5.42714 2.31398 5.82286 2.31398 6.06694 2.55806Z"
                    fill="currentColor"
                  />
                </svg>
                Reply
              </button>

              <button
                className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-primary transition bg-transparent border-none cursor-pointer"
                onClick={() => setShowForward(true)}
              >
                Forward
                <svg
                  width="15"
                  height="16"
                  viewBox="0 0 15 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="ml-1"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M9.73631 1L9.02931 1.707L12.7633 5.441H8.14731C3.65531 5.441 0.000305176 9.097 0.000305176 13.589V14.441H1.00031V13.589C1.00031 9.647 4.20631 6.441 8.14731 6.441H12.7633L9.02931 10.176L9.73631 10.883L14.6773 5.941L9.73631 1Z"
                    fill="currentColor"
                  />
                </svg>
              </button>

              <button
                title="Print All"
                className="flex items-center px-3 py-2 text-gray-700 dark:text-gray-600 hover:text-primary cursor-pointer"
                onClick={PrintMail}
              >
                <AiOutlinePrinter />
              </button>

              {startDeleting ? (
                <ButtonSpinner size="small" />
              ) : (
                <button
                  title="Move to trash"
                  className="flex items-center px-3 py-2 text-gray-700 dark:text-gray-600 hover:text-primary cursor-pointer"
                  onClick={deleteMail}
                >
                  <AiOutlineDelete />
                </button>
              )}
            </div>
          </div>

          <div className="overflow-auto h-[calc(100dvh-254px)] lg:h-[calc(100dvh-200px)] xl:h-[calc(100dvh-150px)]">
            <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-600">
              <div className="sender flex items-center">
                <div
                  className="flex-none flex items-center justify-center rounded-full w-9 h-9 text-lg font-bold"
                  style={{ backgroundColor: "#FFC542" }}
                >
                  {getFirstLetters(extractName(mailContent.from) || "")}
                </div>

                <div className="ml-3 flex flex-wrap items-center">
                  <h3 className="text-xs lg:text-base font-semibold">
                    {extractName(mailContent.from)}
                  </h3>
                  <span className="ml-0 sm:ml-2 text-[0.625rem] lg:text-sm text-gray-500">
                    {"<"}
                    {extractEmail(mailContent.from)}
                    {">"}
                  </span>
                </div>
              </div>

              <div className="receiver mt-3 flex flex-wrap gap-2 text-xs lg:text-sm text-gray-600">
                to:&nbsp;
                {(mailContent?.to || []).map((email: any) => (
                  <span className="receiver_email" key={email}>
                    {extractEmail(email) as any},
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="mailContent_wrapper bg-gray-50 text-gray-800">
                <div
                  className="mailContent__body__message px-4 py-4 border-b border-gray-50 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-base leading-7"
                  dangerouslySetInnerHTML={{
                    __html: sanitizeHTMLImages(mailContent?.body),
                  }}
                />

                <div className="px-4 py-2.5 flex flex-wrap gap-3 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
                  {(mailContent?.attachments || []).map((file: any) => (
                    <div
                      key={file.name}
                      className="file flex items-center gap-3 px-3 py-2 rounded-md border border-gray-200 bg-gray-50 dark:bg-gray-800"
                    >
                      <img src={fileIcon} alt="" className="w-5 h-5" />
                      <p className="text-sm text-gray-700">{file?.name}</p>
                      <img
                        src={downloadIcon}
                        alt=""
                        className="w-4 h-4 ml-2 cursor-pointer"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="reply-portal lg:px-4 py-2">
                <ReplyPortal
                  startReplying={startReplying}
                  stopReply={() => setStartReplying(false)}
                  mailcontent={mailContent}
                  adminID={primaryMember.id}
                  refetch={() => refetch()}
                />
              </div>

              <div className="px-4 pb-8">
                <PrintPage content={mailContent?.body} />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default MailContent;
