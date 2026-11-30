"use client";

import type { ReactNode } from "react";
import { useBooking } from "./booking-provider";

type AppointmentButtonProps = {
  doctorName: string;
  appointmentLink: string | null;
  className: string;
  children: ReactNode;
};

export function AppointmentButton({
  doctorName,
  appointmentLink,
  className,
  children,
}: AppointmentButtonProps) {
  const { openBooking } = useBooking();

  if (appointmentLink) {
    return (
      <a href={appointmentLink} target="_blank" rel="noreferrer" className={className}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <button type="button" onClick={() => openBooking(doctorName)} className={className}>
      {children}
    </button>
  );
}
