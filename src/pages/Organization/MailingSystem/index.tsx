import { useOrganizationContext } from "@/context/OrganizationContext";
import { BOX } from "@/services/mailbox/mailbox-interfaces";
import usePageMetadata from "@/components/UsePageMetadata";
import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  useFlagMail,
  useGetAdminMails,
  useGetUserMails,
  usePermanentDeleteMail,
  useUnflagMail,
} from "@/services/mailbox/use-mailbox";
import MailContent from "./MailContent";
import MailboxList from "./MailboxList";
import { toast } from "sonner";
import "./mailboxsystem.scss";

type Props = {
  mailboxTitle: BOX;
};

const MailingSystem = ({ mailboxTitle }: Props) => {
  const {
    selectedOrganization: { id: orgID, primaryMember },
  } = useOrganizationContext();
  const [selectedMail, setSelectedMail] = useState<any>({});
  const [startReading, setStartReading] = useState<boolean>(false);
  const [startDeleting, setStartDeleting] = useState<boolean>(false);
  const [isflagged, setIsFlagged] = useState<boolean>(false);
  // services hooks
  const { mutateAsync: moveMultipleToTrash, isPending: isMoving } =
    usePermanentDeleteMail();
  const flagMutation = useFlagMail();
  const unflagMutation = useUnflagMail();
  const params = useSearchParams()[0];
  const getAdmin = params.get("admin");
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    setIsAdmin(!!getAdmin);
  }, [getAdmin, params]);

  const {
    data: userMails,
    isLoading,
    refetch,
    isFetching,
  } = useGetUserMails(mailboxTitle, +orgID, { enabled: !isAdmin });
  const { refetch: refetchTrash } = useGetUserMails("Trash", +orgID, {
    enabled: !isAdmin,
  });

  const {
    data: adminMails,
    isLoading: isLoadingAdmin,
    refetch: refetchAdmin,
    isFetching: isFetchingAdmin,
  } = useGetAdminMails({
    orgID,
    adminID: primaryMember.id,
    box: mailboxTitle,
    enabled: isAdmin,
  });

  const { refetch: refetchAdminTrash } = useGetAdminMails({
    orgID,
    adminID: primaryMember.id,
    box: "Trash",
    enabled: isAdmin,
  });

  console.log({ orgID, adminID: primaryMember.id, box: mailboxTitle });

  usePageMetadata({
    title: "Mailbox | Mailrion",
    description: "Create and manage your organization mails here",
  });

  const handleSelectMail = (mail: any) => {
    setSelectedMail(mail);
    setIsFlagged(mail?.flagged);
  };

  const handleStartReading = () => {
    setStartReading(true);
  };

  const handleDeleteMail = async () => {
    setStartDeleting(true);

    try {
      const mailId = String(selectedMail.uid);

      // Trash uses deleteForever, all others use moveToTrash
      if (mailboxTitle === "Trash") {
        await moveMultipleToTrash({
          box: "Trash",
          mailIds: [mailId],
        });

        setStartReading(false);
        setSelectedMail({});
        if (isAdmin) {
          refetchAdmin();
        } else {
          refetch();
        }
      } else {
        await moveMultipleToTrash({
          box: mailboxTitle,
          mailIds: [mailId],
        });

        setStartReading(false);
        setSelectedMail({});
        if (isAdmin) {
          refetchAdmin();
        } else {
          refetch();
        }
      }
    } finally {
      setStartDeleting(false);
    }
  };

  const handleFlagMail = async () => {
    const res = await flagMutation.mutateAsync({
      orgID: orgID as string,
      userID: primaryMember.id,
      mailID: String(selectedMail?.uid),
    });
    if (res) {
      setIsFlagged(true);
    }
  };

  const handleUnFlagMail = async () => {
    const res = await unflagMutation.mutateAsync({
      orgID: orgID as string,
      userID: primaryMember.id,
      mailID: String(selectedMail?.uid),
    });
    if (res) {
      toast.success("Message UnFlagged");
      setIsFlagged(false);
    }
  };

  return (
    <div className="flex w-full relative">
      <MailboxList
        isAdmin={isAdmin}
        title={mailboxTitle}
        selectedMailId={selectedMail?.uid}
        onSelectMail={handleSelectMail}
        handleStartReading={handleStartReading}
        onDeleteMail={handleDeleteMail}
        startDeleting={startDeleting}
        setStartDeleting={setStartDeleting}
        startReading={startReading}
        userMails={isAdmin ? adminMails : userMails}
        isLoading={isAdmin ? isLoadingAdmin : isLoading}
        isFetching={isAdmin ? isFetchingAdmin : isFetching}
        refetch={isAdmin ? refetchAdmin : refetch}
        refetchTrash={isAdmin ? refetchAdminTrash : refetchTrash}
        mailboxType={mailboxTitle}
      />
      <MailContent
        mailContent={selectedMail}
        startReading={startReading}
        startDeleting={startDeleting || isMoving}
        mailboxTitle={mailboxTitle}
        deleteMail={handleDeleteMail}
        flagMail={handleFlagMail}
        unFlagMail={handleUnFlagMail}
        isFlagged={isflagged}
        refetch={isAdmin ? refetchAdmin : refetch}
      />
    </div>
  );
};

export default MailingSystem;
