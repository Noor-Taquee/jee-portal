import "./style.css";

import { USER_SESSION_TOKEN_KEY } from "../../../../../../context/UserContext/Provider";
import { useUser } from "../../../../../../hooks/useUser";
import { useEffect, useRef, useState } from "react";
import { LoaderIcon } from "lucide-react";
import DeletionDisclaimer from "./DeletionDisclaimer";
import PasswordBox from "./PasswordBox";
import Task from "../../../../../../components/Task";

interface Props {
  dialogOpen: boolean;
  setDialogOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isDeleting: boolean;
  setIsDeleting: React.Dispatch<React.SetStateAction<boolean>>;
}

const AccountDeleteDialog = ({
  dialogOpen,
  setDialogOpen,
  isDeleting,
  setIsDeleting,
}: Props) => {
  const user = useUser();
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [agreement, setAgreement] = useState(false);

  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (dialogOpen) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [dialogOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = (e: Event) => {
      e.preventDefault();

      if (!isDeleting) {
        setDialogOpen(false);
      }
    };

    dialog.addEventListener("cancel", handleClose);
    return () => {
      dialog.removeEventListener("cancel", handleClose);
    };
  }, [isDeleting, setDialogOpen]);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isDeleting) return;

    setIsDeleting(true);

    fetch("/api/user/account/delete", {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem(USER_SESSION_TOKEN_KEY)}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        password: password,
      }),
    })
      .then(async (response) => {
        const data: {
          success?: boolean;
          error?: string;
        } = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.error ?? "An error occurred while processing your request"
          );
        }

        setDialogOpen(false);
        user.logout(false);
      })
      .catch((err: unknown) => {
        if (err instanceof Error) {
          setError(
            err.message ?? "An error occurred while processing your request"
          );
        } else {
          setError("An error occurred while processing your request");
        }
      })
      .finally(() => {
        setIsDeleting(false);
      });
  };

  return (
    <dialog
      ref={dialogRef}
      id="account-delete-dialog"
    >
      <form
        id="account-deletion-form"
        onSubmit={handleSubmit}
      >
        <h1>Account Deletion</h1>

        <DeletionDisclaimer />

        <PasswordBox
          password={password}
          setPassword={setPassword}
          setError={setError}
        />

        <div>
          <Task
            checked={agreement}
            header=""
            description="I understand the consequences and want to proceed"
            onCheck={() => setAgreement(true)}
            onUncheck={() => setAgreement(false)}
          />
        </div>

        {error && <p className="deletion-error">{error}</p>}

        <div className="action">
          <button
            type="submit"
            className="cta cta-1 fill danger"
            disabled={!agreement || !password}
          >
            {isDeleting ? (
              <LoaderIcon className="spin" />
            ) : (
              <span>Confirm Delete</span>
            )}
          </button>
          <button
            type="reset"
            className="cta cta-2 fill"
            onClick={() => {
              setAgreement(false);
              setPassword("");
              setDialogOpen(false);
            }}
            disabled={isDeleting}
          >
            <span>Cancel</span>
          </button>
        </div>
      </form>
    </dialog>
  );
};

export default AccountDeleteDialog;
