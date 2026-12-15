import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  ExternalLinkIcon,
  HistoryIcon,
  InfoIcon,
  ScaleIcon,
  ShieldCheckIcon,
} from "lucide-react";
import { useAutoClosePopover } from "@hooks/useAutoClosePopover";
import { usePopoverDismiss } from "@hooks/usePopoverDismiss";

export default function KnowMorePopover() {
  const handleRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  usePopoverDismiss(cardRef, handleRef);
  useAutoClosePopover("know-more-popover");

  return (
    <div
      ref={cardRef}
      role="menu"
      popover="auto"
      id="know-more-popover"
      className="popover-card bottom right up-level"
      style={{ positionAnchor: "--know-more-popover-anschor" }}
    >
      <span
        ref={handleRef}
        className="handle"
      ></span>
      <div className="vertical-container">
        <Link
          aria-label="Terms of Service"
          role="menuitem"
          className="popover-entry"
          to="/legal/terms-of-service"
          target="_blank"
        >
          <ScaleIcon />
          <p>Terms of service</p>
          <ExternalLinkIcon className="next" />
        </Link>
        <Link
          aria-label="disclaimer"
          role="menuitem"
          className="popover-entry"
          to="/legal/disclaimer"
          target="_blank"
        >
          <InfoIcon />
          <p>Disclaimer</p>
          <ExternalLinkIcon className="next" />
        </Link>
        <Link
          aria-label="privacy-policy"
          role="menuitem"
          className="popover-entry"
          to="/legal/privacy-policy"
          target="_blank"
        >
          <ShieldCheckIcon />
          <p>Privacy Policy</p>
          <ExternalLinkIcon className="next" />
        </Link>
        <hr className="divider" />
        <Link
          aria-label="Changelog"
          role="menuitem"
          className="popover-entry"
          to="/changelog"
        >
          <HistoryIcon />
          <p>Changelog</p>
        </Link>
      </div>
    </div>
  );
}
