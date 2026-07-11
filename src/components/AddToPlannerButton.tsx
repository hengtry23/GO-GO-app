"use client";

import { useRouter } from "next/navigation";
import { CalendarPlus } from "lucide-react";
import { toggleSavedTrip, isTripSaved } from "../lib/savedTrips";
import { getCurrentUser } from "../lib/auth";

export default function AddToPlannerButton({
  destinationId,
  className = "",
  children = "Add To Planner",
}: {
  destinationId?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const router = useRouter();

  const handleClick = () => {
    if (!getCurrentUser()) {
      router.push("/login");
      return;
    }

    if (destinationId && !isTripSaved(destinationId)) {
      toggleSavedTrip(destinationId);
    }

    router.push("/profile/trips");
  };

  return (
    <button type="button" onClick={handleClick} className={className}>
      <CalendarPlus className="size-5" />
      {children}
    </button>
  );
}
