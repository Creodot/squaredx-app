export const site = {
  name: "Squared X",
  url: "https://www.squaredx.co.uk",
  description:
    "We tell you which promotions and prices make money across your whole range, and put the answers where your team plans.",
  bookingUrl:
    "https://meetings-eu1.hubspot.com/meetings/sales-squared-x?uuid=545fb62d-e15d-41f6-a935-54f7baa60021",
  linkedin: "https://www.linkedin.com/company/squaredx/",
} as const;

export const headerNav = [
  { href: "/#what-you-get", label: "Product" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#proof", label: "Results" },
  { href: "/how-we-measure-it", label: "Method" },
  { href: "/about", label: "Company" },
] as const;

export const nav = [
  { href: "/how-we-measure-it", label: "How we measure it" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
