"use client";

import { useEffect, useState } from "react";
import { Bookmark } from "lucide-react";
import { isTripSaved, toggleSavedTrip } from "../lib/savedTrips";
import { getCurrentUser } from "../lib/auth";

export default function SaveTripButton({
  destinationId,
  destinationTitle,
  className = "",
}: {
  destinationId: string;
  destinationTitle: string;
  className?: string;
}) {
  const [saved, setSaved] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    // Read localStorage after mount only, so the client's first render
    // matches the server-rendered markup and avoids a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSaved(isTripSaved(destinationId));
    setSignedIn(Boolean(getCurrentUser()));
  }, [destinationId]);

  const handleClick = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();

    if (!signedIn) {
      window.location.href = "/login";
      return;
    }

    setSaved(toggleSavedTrip(destinationId));
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={saved ? `Remove ${destinationTitle} from saved trips` : `Save ${destinationTitle}`}
      aria-pressed={saved}
      className={className}
    >
      <Bookmark className={saved ? "fill-current" : ""} />
    </button>
  );
}
