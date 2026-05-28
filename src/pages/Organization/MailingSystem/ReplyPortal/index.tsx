import { useOrganizationContext } from "@/context/OrganizationContext";
import { useAdminComposeMail } from "@/services/mailbox/use-mailbox";
import TextEditor from "@/components/TextEditor";
import { RiAttachment2 } from "react-icons/ri";
import trash from "@/assets/trashWhite.svg";
import Button from "@/components/Button";
import { extractEmail } from "@/helpers";
import { MdClose } from "react-icons/md";
import { useState } from "react";

type Props = {
  startReplying: boolean;
  stopReply: () => void;
  mailcontent: any;
  adminID: string;
  refetch: () => void;
};

function ReplyPortal({
  startReplying,
  stopReply,
  mailcontent,
  adminID,
  refetch,
}: Props) {
  const [files, setFiles] = useState<File[]>([]);
  const [body, setBody] = useState<string>("");
  const {
    selectedOrganization: { id: orgID },
  } = useOrganizationContext();
  const { mutateAsync: adminComposeMail, isPending: isSending } =
    useAdminComposeMail();

  const handleReply = async () => {
    try {
      const res = await adminComposeMail({
        orgID: orgID as string,
        userID: adminID as string,
        mail: {
          to: [extractEmail(mailcontent?.from) as string],
          subject: `Re: ${mailcontent?.subject}`,
          message: body as any,
          attachment: files,
        },
      });
      if (res) {
        refetch();
        stopReply();
        setFiles([]);
      }
    } catch (error) {
      // errors are toasted in hook
    }
  };

  return (
    <>
      <div
        className={`${
          startReplying ? "block animate-slideUp" : "hidden"
        } w-full border-t border-gray-300 px-8 py-4`}
      >
        <div className="reply-container">
          {/* Close line for mobile */}
          <div
            className="flex items-center justify-center my-3 cursor-pointer"
            onClick={stopReply}
          >
            <div className="hidden md:block w-24 h-1.5 rounded-lg bg-gray-200"></div>
          </div>

          <div className="w-full">
            {/* Header */}
            <div className="flex items-center relative border-t-2 border-primary bg-primary/20 shadow-sm">
              <p className="bg-primary flex justify-center items-center w-16 px-4 py-2 text-sm text-white mr-2">
                Reply
              </p>
              <div className="text-secondary text-base font-medium">
                {mailcontent?.from}
              </div>

              <div
                className="flex cursor-pointer absolute right-0 px-4 py-2 justify-center items-center bg-primary w-[60px] h-[60px]"
                onClick={stopReply}
              >
                <img src={trash} alt="" className="h-full object-contain" />
              </div>
            </div>

            {/* Body */}
            <div className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700">
              <div className="border-b border-gray-300 dark:border-gray-700 p-4">
                <TextEditor
                  onChange={(content) => setBody(content)}
                  value={body}
                />

                {files.length > 0 && (
                  <div className="flex items-center gap-3 flex-wrap mt-3">
                    {files.map((file) => (
                      <div
                        className="flex items-center text-sm bg-gray-100 px-3 py-1 rounded-md"
                        key={file.name}
                      >
                        <span>{file.name}</span>
                        <span
                          className="text-red-500 cursor-pointer ml-2"
                          onClick={() =>
                            setFiles((prevFiles) =>
                              prevFiles.filter((prevFile) => prevFile !== file)
                            )
                          }
                        >
                          <MdClose />
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between p-4 z-[6]">
                <Button
                  size="small"
                  text={isSending ? "Sending..." : "Send"}
                  className="px-4"
                  arrIcon
                  onClick={handleReply}
                  loading={isSending}
                />
                <div className="flex items-center gap-4 border-l border-gray-300 pl-4">
                  <input
                    type="file"
                    id="fileinsert"
                    className="hidden"
                    multiple
                    disabled={isSending}
                    onChange={(e) => {
                      if (e.target.files) {
                        setFiles((prevFiles) => [
                          ...prevFiles,
                          ...Array.from(e.target.files || []),
                        ]);
                      }
                    }}
                  />
                  <label htmlFor="fileinsert" className="cursor-pointer hover:text-primary">
                    <RiAttachment2 className="h-5 w-5" />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ReplyPortal;
