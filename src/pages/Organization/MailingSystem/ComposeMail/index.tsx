import { useOrganizationContext } from "@/context/OrganizationContext";
import MultipleEmailInput from "@/components/MultipleEmailInput";
import usePageMetadata from "@/components/UsePageMetadata";
import { TiAttachmentOutline } from "react-icons/ti";
import { useUtil } from "@/context/UtilProvider";
import Button from "@/components/Button";
import TextEditor from "@/components/TextEditor";
import { toast } from "sonner";
import UseAiPrompt from "@/components/UseAiPrompt";
import { baseURL, extractEmail } from "@/helpers";
import {
  useSaveMailAsDraft,
  useAdminComposeMail,
  usePermanentDeleteMail  
} from "@/services/mailbox/use-mailbox";
import "quill/dist/quill.core.css";
import "quill/dist/quill.snow.css";
import { useCallback, useEffect, useState } from "react";
import "react-quill/dist/quill.snow.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import { IoIosSend } from "react-icons/io";
import { BsStars } from "react-icons/bs";
import { MdClose } from "react-icons/md";

function ComposeMail() {
  const drafts = JSON.parse(localStorage.getItem("drafts") as string) as any;
  const draftId = JSON.parse(localStorage.getItem("draftId") as string) as any;
  const [to, setTo] = useState<string[]>(drafts?.to ? drafts?.to : []);
  const [cc, setCc] = useState<string[]>(drafts?.cc ? drafts?.cc : []);
  const [bcc, setBcc] = useState<string[]>(drafts?.bcc ? drafts?.bcc : []);
  const [subject, setSubject] = useState(
    drafts?.subject ? drafts?.subject : ""
  );
  const [body, setBody] = useState(drafts?.body ? drafts?.body : "");
  const { setPageSearch } = useUtil();
  const [files, setFiles] = useState<File[]>([]);
  const [selectFile, setSelectFile] = useState<boolean>(false);
  const {
    selectedOrganization: { id: orgID, primaryMember },
  } = useOrganizationContext();
  const [usePrompt, setUsePrompt] = useState<boolean>(false);
  const [lastSavedContent, setLastSavedContent] = useState("");
  const navigate = useNavigate();
  const { mutateAsync: adminComposeMail, isPending: isSending } =
    useAdminComposeMail();
  const { mutateAsync: deleteMailForever, isPending: isDeletingDraft } =
    usePermanentDeleteMail(false);
  const { mutateAsync: saveMailAsDraft, isPending: isSavingDraft } =
    useSaveMailAsDraft();
  const params = useSearchParams()[0];
  const getAdmin = params.get("admin");
  const [isAdmin, setIsAdmin] = useState(false);
  const isBusy = isSending || isDeletingDraft;

  usePageMetadata({
    title: `Compose new mail ${isAdmin ? " (Admin)" : ""}`,
    description: "Create new mail, mail that drives sales and engagement",
  });

  useEffect(() => {
    setIsAdmin(!!getAdmin)
  }, [getAdmin, params])

  useEffect(() => {
    setPageSearch({ content: ``, show: false });
  }, []);

  const handleSend = async (e: any) => {
    if (to.length === 0 || !subject.trim() || body === "<p><br></p>") {
      e.preventDefault();
      toast.info("Please fill all fields");
      e.stopPropagation();
      return;
    }

    try {
      await adminComposeMail({
        orgID: orgID as string,
        ...(isAdmin && { userID: primaryMember.id as string }),
        mail: {
          to: to.map((e) => extractEmail(e)).filter(Boolean) as string[],
          subject,
          message: body,
          attachment: files,
          cc:
            cc.length > 0
              ? JSON.stringify(
                  cc.map((e) => extractEmail(e)).filter(Boolean) as string[]
                )
              : undefined,
          bcc:
            bcc.length > 0
              ? JSON.stringify(
                  bcc.map((e) => extractEmail(e)).filter(Boolean) as string[]
                )
              : undefined,
        },
      });
      // setCc("");
      if (draftId) {
        await deleteMailForever({
          box: "Drafts",
          mailIds: [draftId]
        });
        localStorage.removeItem("draftId");
      }
      navigate(`/${baseURL()}/sent${isAdmin ? "?admin=true" : ""}`, {
        replace: true,
      });
    } catch (_err) {}
  };

  const saveDraft = useCallback(async () => {
    // Existing code for saveDraft function

    if (to.length === 0 || !subject.trim() || body === "<p><br></p>") {
      toast.error("Please fill all fields");
      return;
    }

    if (body !== lastSavedContent) {
      // Make API call to save the draft
      try {
        await saveMailAsDraft({
          to: to.map((e) => extractEmail(e)).filter(Boolean) as string[],
          orgID: orgID as string,
          userID: primaryMember.id,
          subject,
          message: body,
          attachment: files,
        });
        setFiles([]);
        setSelectFile(false);
      } catch (_err) {}

      setLastSavedContent(body);
    } else {
      toast.info("No new changes to save");
    }

    navigate(`/${baseURL()}/drafts${isAdmin ? "?admin=true" : ""}`, {
      replace: true,
    });
  }, [
    to,
    subject,
    body,
    lastSavedContent,
    files,
    orgID,
    primaryMember.id,
    cc,
    bcc,
    isAdmin
  ]);

  return (
    <>
      {usePrompt && (
        <UseAiPrompt
          onClose={() => setUsePrompt(false)}
          title="Generate an email subject for a promotional email"
          promptType="subject"
          samples={[
            "Promotion Email subject",
            "Product Launch Announcement Email subject",
            "Webinar Invitation Email subject",
            "Thank You Email subject",
          ]}
          handleUse={(value) => {
            setSubject(value);
            setUsePrompt(false);
          }}
        />
      )}
      <div className="relative w-full overflow-hidden">
        {/* HEADER */}
        <div className="w-full border-b border-gray-300 dark:border-gray-700 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto flex-wrap gap-2 flex justify-between items-center px-4 py-2">
            <h3 className="text-2xl font-medium truncate text-gray-700 dark:text-gray-200">
              {`Compose New Mail${isAdmin ? ` (${primaryMember.name})` : ""}`}
            </h3>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-3">
                <label
                  htmlFor="fileinsert"
                  onClick={() => setSelectFile(!selectFile)}
                  className="cursor-pointer"
                  title="Attachment"
                >
                  <TiAttachmentOutline className="w-5 h-5 object-contain hover:text-primary" />
                </label>
                <input
                  type="file"
                  id="fileinsert"
                  className="hidden"
                  disabled={isBusy}
                  multiple
                  onChange={(e) => {
                    if (e.target.files) {
                      setFiles((prevFiles) => [
                        ...prevFiles,
                        ...Array.from(e.target.files || []),
                      ]);
                    }
                  }}
                />
              </div>

              <Button
                size="small"
                variant="outline"
                type="button"
                disabled={(!to && !subject && !body) || isBusy}
                text={isSavingDraft ? "Drafting..." : "Save draft"}
                loading={isSavingDraft}
                className="border-gray-300"
                onClick={saveDraft}
              />

              <Button
                size="small"
                type="button"
                icon={<IoIosSend className="w-4 h-4" />}
                disabled={!to && !subject && !body}
                text={isBusy ? "Sending..." : "Send"}
                loading={isBusy || isSavingDraft}
                className=""
                onClick={handleSend}
              />
            </div>
          </div>
        </div>

        {/* BODY */}
        <div className="max-w-7xl mx-auto h-[calc(100dvh-180px)] lg:h-[calc(100dvh-150px)] overflow-y-auto px-4 py-3 space-y-2 text-sm text-gray-800 dark:text-gray-200">
          {/* TO */}
          <div className="flex items-center border-b border-gray-200 dark:border-gray-700 pb-1">
            <label htmlFor="To" className="w-14 text-gray-500">
              To
            </label>
            <MultipleEmailInput
              id="To"
              onEmailsChange={(emails: string[]) => setTo(emails)}
            />
          </div>

          {/* CC */}
          <div className="flex items-center border-b border-gray-200 dark:border-gray-700 pb-1">
            <label htmlFor="CC" className="w-14 text-gray-500">
              Cc
            </label>
            <MultipleEmailInput
              id="CC"
              onEmailsChange={(emails: string[]) => setCc(emails)}
            />
          </div>

          {/* BCC */}
          <div className="flex items-center border-b border-gray-200 dark:border-gray-700 pb-1">
            <label htmlFor="BCC" className="w-14 text-gray-500">
              Bcc
            </label>
            <MultipleEmailInput
              id="BCC"
              onEmailsChange={(emails: string[]) => setBcc(emails)}
            />
          </div>

          {/* SUBJECT */}
          <div className="flex items-center border-b border-gray-200 dark:border-gray-700 pb-1">
            <input
              id="subject"
              name="subject"
              type="text"
              required
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="px-2 py-2 w-full ml-2 rounded-md
                bg-transparent border-gray-200 dark:border-gray-600
                text-sm placeholder:text-gray-500 focus:outline-transparent focus:ring-0
                focus:outline-none focus:border-primary hover:border-primary transition-colors"
            />
            <Button
              size="small"
              className="whitespace-nowrap"
              onClick={() => setUsePrompt(true)}
              text="AI suggest"
              icon={<BsStars className="w-3 h-3" />}
            />
          </div>

          {/* TEXT EDITOR */}
          <div className="pt-2 overflow-hidden">
            <TextEditor onChange={(content) => setBody(content)} value={body} />

            {/* ATTACHMENT LIST */}
            {files.length > 0 && (
              <div className="flex items-center flex-wrap gap-2 mt-2">
                {files.map((file) => (
                  <div
                    key={file.name}
                    className="flex items-center bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md px-2 py-1"
                  >
                    <span className="text-xs text-gray-700 dark:text-gray-300">
                      {file.name}
                    </span>
                    <button
                      className="ml-2 text-red-500 font-semibold hover:text-red-700 cursor-pointer"
                      onClick={() => {
                        setFiles((prevFiles) =>
                          prevFiles.filter((prevFile) => prevFile !== file)
                        );
                      }}
                    >
                      <MdClose />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default ComposeMail;
