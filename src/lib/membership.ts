export type MembershipCategoryKey =
  | "individual"
  | "couples"
  | "short-term"
  | "corporate";

export interface MembershipTier {
  id: string;
  category: MembershipCategoryKey;
  title: string;
  priceKsh: number;
  badge?: string;
  highlight?: boolean;
  subtitle?: string;
  details: string[];
}

export interface MembershipCategoryGroup {
  key: MembershipCategoryKey;
  label: string;
  description: string;
  whatsappMessage: string;
}

export const membershipCategories: MembershipCategoryGroup[] = [
  {
    key: "individual",
    label: "Individual",
    description:
      "Individual membership options from monthly to full-year plans.",
    whatsappMessage:
      "Hello Evanex Fitness Centre, I would like to enquire about Individual memberships.",
  },
  {
    key: "couples",
    label: "Couples",
    description: "Monthly and half-year membership packages for couples.",
    whatsappMessage:
      "Hello Evanex Fitness Centre, I would like to enquire about Couples memberships.",
  },
  {
    key: "short-term",
    label: "General & Short-Term",
    description:
      "Single sessions, weekly and biweekly passes, student and traveller options.",
    whatsappMessage:
      "Hello Evanex Fitness Centre, I would like to enquire about General and Short-Term passes.",
  },
  {
    key: "corporate",
    label: "Corporate Offers",
    description: "Group membership packages for 5 or 10 people.",
    whatsappMessage:
      "Hello Evanex Fitness Centre, I would like to enquire about Corporate membership offers.",
  },
];

export const membershipTiers: MembershipTier[] = [
  // Individual
  {
    id: "ind-monthly",
    category: "individual",
    title: "MONTHLY",
    priceKsh: 3800,
    badge: "RECOMMENDED",
    highlight: true,
    subtitle: "Individual Plan",
    details: [
      "Monthly individual membership",
      "Evanex Fitness Centre · Utawala",
      "Flexible month-to-month option",
    ],
  },
  {
    id: "ind-quarterly",
    category: "individual",
    title: "QUARTERLY",
    priceKsh: 10000,
    subtitle: "Individual Plan",
    details: [
      "Quarterly individual membership",
      "Evanex Fitness Centre · Utawala",
      "Three-month individual option",
    ],
  },
  {
    id: "ind-4-months",
    category: "individual",
    title: "4 MONTHS",
    priceKsh: 13000,
    subtitle: "Individual Plan",
    details: [
      "4 months individual membership",
      "Evanex Fitness Centre · Utawala",
      "Four-month individual option",
    ],
  },
  {
    id: "ind-half-year",
    category: "individual",
    title: "HALF YEAR",
    priceKsh: 18000,
    subtitle: "Individual Plan",
    details: [
      "Half year individual membership",
      "Evanex Fitness Centre · Utawala",
      "Six-month individual option",
    ],
  },
  {
    id: "ind-full-year",
    category: "individual",
    title: "FULL YEAR",
    priceKsh: 34000,
    subtitle: "Individual Plan",
    details: [
      "Full year individual membership",
      "Evanex Fitness Centre · Utawala",
      "Twelve-month individual option",
    ],
  },

  // Couples
  {
    id: "couple-monthly",
    category: "couples",
    title: "MONTHLY",
    priceKsh: 6000,
    badge: "COUPLES",
    highlight: true,
    subtitle: "Couples Plan",
    details: [
      "Couples monthly membership",
      "For two training partners",
      "Evanex Fitness Centre · Utawala",
    ],
  },
  {
    id: "couple-half-year",
    category: "couples",
    title: "HALF YEAR",
    priceKsh: 30000,
    subtitle: "Couples Plan",
    details: [
      "Couples half year membership",
      "For two training partners",
      "Evanex Fitness Centre · Utawala",
    ],
  },

  // General and Short-Term
  {
    id: "short-session",
    category: "short-term",
    title: "SINGLE SESSION",
    priceKsh: 350,
    subtitle: "Short-Term",
    details: [
      "Single session entry",
      "Pay-as-you-go visit option",
      "Evanex Fitness Centre · Utawala",
    ],
  },
  {
    id: "short-weekly",
    category: "short-term",
    title: "WEEKLY",
    priceKsh: 1300,
    subtitle: "Short-Term",
    details: [
      "Weekly membership pass",
      "Short-term access option",
      "Evanex Fitness Centre · Utawala",
    ],
  },
  {
    id: "short-biweekly",
    category: "short-term",
    title: "BIWEEKLY",
    priceKsh: 2100,
    subtitle: "Short-Term",
    details: [
      "Biweekly membership pass",
      "Short-term access option",
      "Evanex Fitness Centre · Utawala",
    ],
  },
  {
    id: "short-students",
    category: "short-term",
    title: "STUDENTS (24 YEARS)",
    priceKsh: 3300,
    badge: "STUDENTS (24 YEARS)",
    subtitle: "Students (24 years)",
    details: [
      "Students (24 years)",
      "Student membership rate",
      "Evanex Fitness Centre · Utawala",
    ],
  },
  {
    id: "short-travellers",
    category: "short-term",
    title: "TRAVELLERS",
    priceKsh: 7500,
    subtitle: "25 entries within 3 months",
    details: [
      "25 entries within 3 months",
      "Built for visiting or travelling members",
      "Evanex Fitness Centre · Utawala",
    ],
  },

  // Corporate Offers
  {
    id: "corp-5-people",
    category: "corporate",
    title: "5 PEOPLE",
    priceKsh: 17500,
    subtitle: "Corporate offer for 5 people",
    details: [
      "Corporate offer for 5 people",
      "Group package for 5 team members",
      "Evanex Fitness Centre · Utawala",
    ],
  },
  {
    id: "corp-10-people",
    category: "corporate",
    title: "10 PEOPLE",
    priceKsh: 33000,
    badge: "TEAM PACK",
    highlight: true,
    subtitle: "Corporate offer for 10 people",
    details: [
      "Corporate offer for 10 people",
      "Group package for 10 team members",
      "Evanex Fitness Centre · Utawala",
    ],
  },
];

export function formatKsh(amount: number): string {
  return `KSh ${amount.toLocaleString("en-KE")}`;
}
