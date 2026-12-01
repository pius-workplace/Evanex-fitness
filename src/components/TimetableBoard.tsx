"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CalendarCheck, Clock } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site";
import { OPENING_HOURS, timetableRows } from "@/lib/timetable";

export function TimetableBoard() {
  const reduce = useReducedMotion();
  const scheduleWaUrl = buildWhatsAppUrl(
    "Hello Evanex Fitness Centre, could you share the latest weekly class schedule and timings?",
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#121216] p-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#facc15]">
          <Clock className="h-4 w-4" aria-hidden="true" />
          <span>Weekly Schedule</span>
        </div>

        <a
          href={scheduleWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Check the latest Evanex timetable on WhatsApp"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#dc2626] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#ef4444]"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          <span>Check Weekly Timetable</span>
        </a>
      </div>

      {/* Confirmed opening hours */}
      <div className="grid gap-2 rounded-2xl border border-white/10 bg-[#09090b] p-4 text-xs text-neutral-300 sm:grid-cols-3">
        {OPENING_HOURS.map((item) => (
          <div key={item.label} className="rounded-xl bg-[#121216] px-4 py-3">
            <span className="block text-[10px] font-bold tracking-widest text-[#facc15]">
              {item.label}
            </span>
            <strong className="mt-1 block font-display text-xl leading-tight tracking-wide text-white">
              {item.hours}
            </strong>
          </div>
        ))}
      </div>

      {/* Day-row schedule layout */}
      <div className="space-y-3">
        {timetableRows.map((row, idx) => (
          <motion.div
            key={row.day}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: reduce ? 0 : 0.35,
              delay: reduce ? 0 : idx * 0.04,
            }}
            className="grid grid-cols-1 gap-2.5 rounded-2xl border border-white/10 bg-[#121216]/80 p-3 md:grid-cols-12 md:items-stretch"
          >
            {/* Left day badge */}
            <div className="flex flex-col justify-center rounded-xl bg-[#dc2626] px-4 py-3 text-white md:col-span-2">
              <span className="font-display text-3xl leading-none tracking-wider">
                {row.day}
              </span>
              <span className="mt-1 text-[11px] font-semibold text-white/90">
                {row.gymHours}
              </span>
            </div>

            {/* Paired schedule blocks */}
            {row.slots.map((slot, slotIndex) => (
              <div
                key={`${row.day}-${slotIndex}`}
                className="flex flex-col justify-between rounded-xl bg-white px-4 py-3 text-center text-[#09090b] md:col-span-5"
              >
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#dc2626]">
                  {slot.label}
                </span>
                <p className="mt-1 font-display text-2xl leading-tight tracking-wide text-[#09090b]">
                  {slot.serviceGroup}
                </p>
                <span className="mt-1 text-xs font-medium text-neutral-600">
                  {slot.windowText}
                </span>
              </div>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
