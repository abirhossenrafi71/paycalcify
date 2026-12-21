export default function manifest() {
  return {
    name: "PayCalcify — Free U.S. Wage, Overtime & Work Hours Calculators",
    short_name: "PayCalcify",
    description:
      "Free U.S. hourly, salary, overtime, work hours, time card, weekly, and biweekly gross pay calculators.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#102B4C",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
