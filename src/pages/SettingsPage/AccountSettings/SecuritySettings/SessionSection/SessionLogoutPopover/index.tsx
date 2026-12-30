import "./style.css";

import { useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CircleLoaderIcon } from "@icons";

interface Props {
  sessionToken: string;
}

const SessionLogoutPopover = ({ sessionToken }: Props) => {
  const [message, setMessage] = useState("Logout this session ?");
  const queryClient = useQueryClient();

  const popoverRef = useRef<HTMLDivElement>(null);

  const { mutate, isPending } = useMutation({
    mutationFn: () => revokeSession(sessionToken),
    onMutate: () => {},
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["user-sessions"] });
      popoverRef.current?.hidePopover?.();
    },
    onError: () => {
      setMessage("Unable to logout the session");
    },
  });

  return (
    <div
      ref={popoverRef}
      role="alert"
      popover="auto"
      className="popover-card"
      id="session-logout-popover"
    >
      <p className="message">{message}</p>
      <div>
        <button
          aria-label="Cancel"
          disabled={isPending}
          popoverTarget="session-logout-popover"
          popoverTargetAction="hide"
          className="select-button"
        >
          <span>Cancel</span>
        </button>
        <button
          aria-label="Logout"
          className="cta cta-1"
          onClick={() => mutate()}
          disabled={isPending}
        >
          {isPending ? (
            <CircleLoaderIcon className="spin" />
          ) : (
            <span>Logout</span>
          )}
        </button>
      </div>
    </div>
  );
};

const revokeSession = async (sessionToken: string) => {
  const response = await fetch("/api/auth/logout", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${sessionToken}`,
    },
  });

  const data = (await response.json()) as {
    success?: boolean;
    error?: string;
  };

  if (!response.ok || !data.success) {
    throw new Error(data.error ?? "Unable to logout the session");
  }
};

export default SessionLogoutPopover;
