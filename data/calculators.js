export const CALCULATOR_CATEGORIES = [
  { id: "all", label: "All Tools" },
  { id: "Pay", label: "Pay" },
  { id: "Time", label: "Time" },
];

export const CALCULATOR_TOOLS = [
  {
    id: "hourly-to-salary",
    title: "Hourly to Salary Calculator",
    href: "/calculators/hourly-to-salary",
    category: "Pay",
    icon: "DollarSign",
    description:
      "Convert your hourly wage into annual, monthly, biweekly, and weekly gross pay based on your weekly hours.",
    formulaHint: "Hourly rate × weekly hours × 52",
    keywords: ["hourly", "salary", "annual", "wage", "2080", "gross"],
  },
  {
    id: "salary-to-hourly",
    title: "Salary to Hourly Calculator",
    href: "/calculators/salary-to-hourly",
    category: "Pay",
    icon: "Briefcase",
    description:
      "Break down an annual salary offer into an exact hourly rate, daily pay, and per-paycheck earnings.",
    formulaHint: "Annual salary ÷ annual paid hours",
    keywords: ["salary", "hourly", "offer", "convert", "annual", "rate"],
  },
  {
    id: "overtime-pay",
    title: "Overtime Pay Calculator",
    href: "/calculators/overtime-pay",
    category: "Pay",
    icon: "TrendingUp",
    description:
      "Calculate regular and overtime earnings using standard 1.5× time-and-a-half or custom overtime multipliers.",
    formulaHint: "Regular (40h) + 1.5× overtime hours",
    keywords: ["overtime", "1.5x", "time and a half", "flsa", "extra hours"],
  },
  {
    id: "work-hours",
    title: "Work Hours Calculator",
    href: "/calculators/work-hours",
    category: "Time",
    icon: "Clock",
    description:
      "Sum total daily shift hours across a workweek while automatically subtracting unpaid lunch and meal breaks.",
    formulaHint: "Shift duration − unpaid break time",
    keywords: ["work hours", "shift", "schedule", "breaks", "lunch", "total"],
  },
  {
    id: "time-card",
    title: "Time Card Calculator",
    href: "/calculators/time-card",
    category: "Time",
    icon: "CalendarClock",
    description:
      "Log daily clock-in and clock-out times across the week for a clean, itemized timesheet hour summary.",
    formulaHint: "Clock-in to clock-out daily log",
    keywords: ["time card", "timesheet", "clock in", "clock out", "punch"],
  },
  {
    id: "weekly-pay",
    title: "Weekly Pay Calculator",
    href: "/calculators/weekly-pay",
    category: "Pay",
    icon: "Wallet",
    description:
      "Estimate gross earnings for a 7-day pay cycle by combining regular shift hours with any weekend or overtime pay.",
    formulaHint: "Weekly regular + overtime gross",
    keywords: ["weekly", "paycheck", "7 days", "gross pay", "wage"],
  },
  {
    id: "biweekly-pay",
    title: "Biweekly Pay Calculator",
    href: "/calculators/biweekly-pay",
    category: "Pay",
    icon: "Landmark",
    description:
      "Project your gross pay baseline across a standard 14-day, 26-paycheck-per-year U.S. payroll schedule.",
    formulaHint: "14-day cycle · 26 pay periods/yr",
    keywords: ["biweekly", "two weeks", "26 paychecks", "payroll", "14 days"],
  },
];

export const SAMPLE_PREVIEW_DATA = {
  badge: "Sample Preview",
  modeLabel: "Hourly → Annual Salary",
  inputs: [
    { label: "Hourly Rate", value: "$28.50", unit: "/ hr" },
    { label: "Hours / Week", value: "40", unit: "hrs" },
    { label: "Weeks / Year", value: "52", unit: "wks" },
  ],
  annualGross: "$59,280",
  annualHours: "2,080 paid hours / year",
  breakdowns: [
    { label: "Monthly Gross", value: "$4,940.00" },
    { label: "Biweekly Paycheck", value: "$2,280.00" },
    { label: "Weekly Gross", value: "$1,140.00" },
    { label: "Daily (8 hrs)", value: "$228.00" },
  ],
};

export const WHY_CHOOSE_ITEMS = [
  {
    id: "us-standards",
    title: "Built for U.S. Pay Standards",
    description:
      "Grounded in standard 40-hour workweeks, 2,080 annual hours, 26 biweekly pay cycles, and 1.5× overtime conventions.",
    icon: "ShieldCheck",
  },
  {
    id: "clean-clarity",
    title: "Clean, Distraction-Free Interface",
    description:
      "Every calculator layout is structured for instant readability—clear numbers, transparent formulas, and zero visual clutter.",
    icon: "Sparkles",
  },
  {
    id: "mobile-ready",
    title: "Fast on Desktop and Mobile",
    description:
      "Check a shift total on your phone between jobs or compare full-time salary offers comfortably on a widescreen monitor.",
    icon: "Smartphone",
  },
  {
    id: "free-private",
    title: "Always Free, No Account Walls",
    description:
      "Open a tool and get answers right away without mandatory sign-ups, gated paywalls, or unnecessary steps.",
    icon: "Zap",
  },
];
