import type { MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { copy } from "@/copy/es-PE";

/**
 * "← Volver" on Términos and Privacidad (DEC-35).
 * Goes back to the page that opened it (the app menu or the landing).
 * Opened directly, with no in-app history, it falls back to the landing.
 * It used to always go to /entrar, which made signed-in users reload the app
 * and flashed the dark page background.
 */
export function LegalBackLink() {
  const location = useLocation();
  const navigate = useNavigate();
  const hasInAppHistory = location.key !== "default";

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const newTab =
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey;
    if (!hasInAppHistory || newTab) {
      return;
    }
    event.preventDefault();
    navigate(-1);
  };

  return (
    <Link to="/entrar" className="legal__back" onClick={onClick}>
      ← {copy.legal.back}
    </Link>
  );
}
