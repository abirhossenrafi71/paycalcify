export const CALCULATOR_CATEGORIES = [
  {
    id: "all",
    label: "All Tools",
    description:
      "Browse all seven free PayCalcify calculators covering U.S. wages, salaries, overtime, daily shift hours, and weekly or biweekly gross paychecks.",
  },
  {
    id: "Pay",
    label: "Pay",
    description:
      "Pay calculators convert hourly wages and annual salaries, estimate overtime earnings, and calculate weekly (52/year) or biweekly (26/year) gross pay.",
  },
  {
    id: "Time",
    label: "Time",
    description:
      "Time calculators measure shift durations from clock-in to clock-out, deduct unpaid meal breaks, support overnight hours, and output payroll-ready decimal hours.",
  },
];

export const CALCULATOR_TOOLS = [
  {
    id: "hourly-to-salary",
    title: "Hourly to Salary Calculator",
    href: "/calculators/hourly-to-salary",
    category: "Pay",
    icon: "DollarSign",
    description:
      "Convert your hourly wage into estimated annual salary, monthly pay, biweekly paychecks, weekly pay, and daily gross earnings.",
    formulaHint: "Hourly rate × weekly hrs × wks/yr",
    keywords: ["hourly", "salary", "annual", "wage", "2080", "gross", "convert"],
  },
  {
    id: "salary-to-hourly",
    title: "Salary to Hourly Calculator",
    href: "/calculators/salary-to-hourly",
    category: "Pay",
    icon: "Briefcase",
    description:
      "Break down a full-time or part-time annual salary offer into an equivalent hourly rate, weekly pay, biweekly paycheck, and daily pay.",
    formulaHint: "Annual salary ÷ annual work hrs",
    keywords: ["salary", "hourly", "offer", "convert", "annual", "rate", "job"],
  },
  {
    id: "overtime-pay",
    title: "Overtime Pay Calculator",
    href: "/calculators/overtime-pay",
    category: "Pay",
    icon: "TrendingUp",
    description:
      "Estimate regular pay, 1.5× time-and-a-half or 2.0× double-time overtime earnings, and total weekly gross pay above your threshold.",
    formulaHint: "Regular hrs + overtime multiplier",
    keywords: ["overtime", "1.5x", "2.0x", "time and a half", "flsa", "extra hours"],
  },
  {
    id: "work-hours",
    title: "Work Hours Calculator",
    href: "/calculators/work-hours",
    category: "Time",
    icon: "Clock",
    description:
      "Calculate net shift hours from clock-in and clock-out times, deduct unpaid meal breaks, support overnight shifts, and convert to decimal hours.",
    formulaHint: "Clock-out − clock-in − break",
    keywords: ["work hours", "shift", "overnight", "breaks", "lunch", "decimal"],
  },
  {
    id: "time-card",
    title: "Time Card Calculator",
    href: "/calculators/time-card",
    category: "Time",
    icon: "CalendarClock",
    description:
      "Log daily clock-in and clock-out entries across Monday–Sunday (including split shifts), deduct breaks, and estimate weekly gross pay.",
    formulaHint: "Weekly shifts − breaks + OT",
    keywords: ["time card", "timesheet", "clock in", "clock out", "split shift"],
  },
  {
    id: "weekly-pay",
    title: "Weekly Pay Calculator",
    href: "/calculators/weekly-pay",
    category: "Pay",
    icon: "Wallet",
    description:
      "Enter daily hours from Monday through Sunday to estimate weekly gross pay, separating regular pay, overtime, and optional weekend differentials.",
    formulaHint: "Mon–Sun regular, OT & weekend",
    keywords: ["weekly", "paycheck", "7 days", "gross pay", "weekend", "wage"],
  },
  {
    id: "biweekly-pay",
    title: "Biweekly Pay Calculator",
    href: "/calculators/biweekly-pay",
    category: "Pay",
    icon: "Landmark",
    description:
      "Estimate your 14-day biweekly gross paycheck including regular and overtime hours, plus monthly and 26-paycheck annual projections.",
    formulaHint: "14-day cycle · 26 paychecks/yr",
    keywords: ["biweekly", "two weeks", "26 paychecks", "payroll", "14 days"],
  },
];

export const SAMPLE_PREVIEW_DATA = {
  badge: "Sample Estimate",
  modeLabel: "Hourly → Annual Salary",
  inputs: [
    { label: "Hourly Rate", value: "$28.50", unit: "/ hr" },
    { label: "Hours / Week", value: "40", unit: "hrs" },
    { label: "Weeks / Year", value: "52", unit: "wks" },
  ],
  annualGross: "$59,280.00",
  annualHours: "2,080 paid hours / year",
  breakdowns: [
    { label: "Monthly Gross", value: "$4,940.00" },
    { label: "Biweekly Paycheck", value: "$2,280.00" },
    { label: "Weekly Gross", value: "$1,140.00" },
    { label: "Daily (5-day wk)", value: "$228.00" },
  ],
};

export const WHY_CHOOSE_ITEMS = [
  {
    id: "us-standards",
    title: "Built for U.S. Pay Conventions",
    description:
      "Uses familiar U.S. benchmarks—40-hour workweeks, 2,080 annual hours, 26 biweekly pay periods, and configurable 1.5× or 2.0× overtime rates.",
    icon: "ShieldCheck",
  },
  {
    id: "transparent-math",
    title: "Step-by-Step Transparency",
    description:
      "Every calculator shows the exact formula breakdown alongside your results so you can double-check job offers, timesheets, or paystubs.",
    icon: "Sparkles",
  },
  {
    id: "mobile-ready",
    title: "Fast on Phone or Desktop",
    description:
      "Check a shift total on your phone between jobs or compare full-time salary packages side by side on a desktop screen.",
    icon: "Smartphone",
  },
  {
    id: "free-private",
    title: "100% Free, Zero Account Walls",
    description:
      "Every calculation runs directly in your browser with no sign-up forms, paywalls, or stored personal wage data.",
    icon: "Zap",
  },
];

export const HOME_FAQS = [
  {
    question: "Who are PayCalcify calculators built for?",
    answer:
      "PayCalcify is designed for U.S. hourly workers, salaried employees, freelancers, and job seekers who want a fast, reliable way to convert wages, check overtime, sum weekly time cards, and compare weekly or biweekly gross paychecks.",
  },
  {
    question: "Do PayCalcify calculators subtract federal, state, or FICA taxes?",
    answer:
      "No. All PayCalcify tools calculate estimated gross pay before taxes, Social Security and Medicare (FICA), health insurance premiums, or retirement deductions. Your actual take-home paycheck depends on your W-4 elections, state and local tax rules, and employer deductions.",
  },
  {
    question: "How is an hourly wage converted into an annual salary?",
    answer:
      "Multiply your hourly rate by your weekly hours and the number of paid weeks per year. For a standard U.S. full-time schedule (40 hours/week × 52 weeks/year = 2,080 hours), $25.00 per hour equals $52,000.00 in gross annual salary.",
  },
  {
    question: "Why does the Biweekly Pay Calculator multiply by 26 instead of 24?",
    answer:
      "A biweekly pay schedule issues a paycheck once every 14 days (every two weeks), which equals 26 paychecks in a 52-week year. Semimonthly payroll, by contrast, pays twice per month on fixed dates for 24 paychecks per year.",
  },
  {
    question: "Can I calculate overnight shifts and unpaid meal breaks?",
    answer:
      "Yes. Both the Work Hours Calculator and the Time Card Calculator automatically detect overnight shifts when your clock-out time is earlier than your clock-in time, subtract unpaid break durations, and output both hours-and-minutes and decimal hours.",
  },
  {
    question: "Does PayCalcify guarantee legal overtime or payroll compliance?",
    answer:
      "No. PayCalcify provides educational gross-pay estimates based strictly on the rates, hours, thresholds, and multipliers you enter. Overtime eligibility, daily overtime rules, and regular-rate definitions vary under federal FLSA exemptions, state labor laws, and employer policies.",
  },
];
