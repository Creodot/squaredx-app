export const site = {
  name: "Squared X",
  url: "https://www.squaredx.co.uk",
  description:
    "We tell you which promotions and prices make money across your whole range, and put the answers where your team plans.",
  // Booking link carried over from the current squaredx.co.uk site.
  bookingUrl:
    "https://meetings-eu1.hubspot.com/meetings/sales-squared-x?uuid=545fb62d-e15d-41f6-a935-54f7baa60021",
  linkedin: "https://www.linkedin.com/company/squaredx/",
} as const;

export const nav = [
  { href: "/how-we-measure-it", label: "How we measure it" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
