import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "PayCalcify | Your Work. Your Pay. Simplified.",
  description:
    "Free online wage, salary, overtime, and work-hour calculators built for U.S. workers. Convert hourly wages, track shift time, and plan weekly or biweekly paychecks.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0B1F3A] selection:bg-blue-100 selection:text-[#0B1F3A]">
        {children}
      </body>
    </html>
  );
}
