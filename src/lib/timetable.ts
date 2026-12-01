export type DayCode = "MON" | "TUE" | "WED" | "THU" | "FRI" | "SAT" | "SUN";

export interface ScheduleSlot {
  label: string;
  windowText: string;
  serviceGroup: string;
}

export interface TimetableRow {
  day: DayCode;
  fullDay: string;
  gymHours: string;
  slots: [ScheduleSlot, ScheduleSlot];
}

export const TIMETABLE_NOTICE =
  "Class times and session slots are subject to change and should be confirmed directly with Evanex Fitness Centre before visiting.";

export const OPENING_HOURS = [
  { label: "Monday – Friday", hours: "5:00 AM – 10:00 PM" },
  { label: "Saturday & Public Holidays", hours: "6:00 AM – 8:00 PM" },
  { label: "Sunday", hours: "Closed" },
] as const;

export const timetableRows: TimetableRow[] = [
  {
    day: "MON",
    fullDay: "Monday",
    gymHours: "5:00 AM – 10:00 PM",
    slots: [
      {
        label: "MORNING SESSION",
        windowText: "Confirm exact time with gym",
        serviceGroup: "Aerobics / Steps / Katabox / Tae Bo",
      },
      {
        label: "EVENING SESSION",
        windowText: "Confirm exact time with gym",
        serviceGroup: "Body Toning / Tabata / Yoga",
      },
    ],
  },
  {
    day: "TUE",
    fullDay: "Tuesday",
    gymHours: "5:00 AM – 10:00 PM",
    slots: [
      {
        label: "MORNING SESSION",
        windowText: "Confirm exact time with gym",
        serviceGroup: "Body Toning / Tabata / Yoga",
      },
      {
        label: "EVENING SESSION",
        windowText: "Confirm exact time with gym",
        serviceGroup: "Zumba / Circuits",
      },
    ],
  },
  {
    day: "WED",
    fullDay: "Wednesday",
    gymHours: "5:00 AM – 10:00 PM",
    slots: [
      {
        label: "MORNING SESSION",
        windowText: "Confirm exact time with gym",
        serviceGroup: "Aerobics / Steps / Katabox / Tae Bo",
      },
      {
        label: "EVENING SESSION",
        windowText: "Confirm exact time with gym",
        serviceGroup: "Zumba / Circuits",
      },
    ],
  },
  {
    day: "THU",
    fullDay: "Thursday",
    gymHours: "5:00 AM – 10:00 PM",
    slots: [
      {
        label: "MORNING SESSION",
        windowText: "Confirm exact time with gym",
        serviceGroup: "Body Toning / Tabata / Yoga",
      },
      {
        label: "EVENING SESSION",
        windowText: "Confirm exact time with gym",
        serviceGroup: "Aerobics / Steps / Katabox / Tae Bo",
      },
    ],
  },
  {
    day: "FRI",
    fullDay: "Friday",
    gymHours: "5:00 AM – 10:00 PM",
    slots: [
      {
        label: "MORNING SESSION",
        windowText: "Confirm exact time with gym",
        serviceGroup: "Zumba / Circuits",
      },
      {
        label: "EVENING SESSION",
        windowText: "Confirm exact time with gym",
        serviceGroup: "Individualised Workouts",
      },
    ],
  },
  {
    day: "SAT",
    fullDay: "Saturday & Public Holidays",
    gymHours: "6:00 AM – 8:00 PM",
    slots: [
      {
        label: "MORNING SESSION",
        windowText: "Open 6:00 AM – 8:00 PM",
        serviceGroup: "Group & Conditioning Sessions",
      },
      {
        label: "AFTERNOON SESSION",
        windowText: "Confirm schedule with gym",
        serviceGroup: "Zumba / Circuits & Toning",
      },
    ],
  },
  {
    day: "SUN",
    fullDay: "Sunday",
    gymHours: "Closed",
    slots: [
      {
        label: "SUNDAY STATUS",
        windowText: "Closed",
        serviceGroup: "Gym Closed on Sundays",
      },
      {
        label: "NEXT OPENING",
        windowText: "Reopens Monday 5:00 AM",
        serviceGroup: "Naivas Utawala Mall · Opposite GSU",
      },
    ],
  },
];
