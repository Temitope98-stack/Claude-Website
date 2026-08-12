// Central place for editable business info, links, and content placeholders.
// Update these values as real details become available.

export const siteConfig = {
  name: "Nexora Studio",
  tagline: "Digital Solutions. Built to Move Your Business Forward.",
  description:
    "Nexora Studio is a multidisciplinary digital studio that brings creative, technical, and marketing specialists together to help businesses build and grow online.",
  url: "https://nexorastudio.com", // TODO: replace with real domain once live

  contact: {
    email: "nexorahstudio@gmail.com",
    phone: "+234 81 69604822",
    whatsapp: "https://wa.me/2348169604822",
    location: "[Business location — add if applicable]",
  },

  cta: {
    primaryLabel: "Start Your Project",
    primaryHref: "https://www.upwork.com/freelancers/~012e82ca1880d7d82c?mp_source=share",
    secondaryLabel: "View Our Work",
  },

  social: {
    upwork: "https://www.upwork.com/freelancers/~012e82ca1880d7d82c?mp_source=share",
    instagram: "#", // TODO: add real handle
    linkedin: "#", // TODO: add real handle
    twitter: "#", // TODO: add real handle
  },

  stats: [
    { value: "[X]+", label: "Projects Delivered" },
    { value: "[X]+", label: "Happy Clients" },
    { value: "[X]+", label: "Years of Experience" },
    { value: "[X]+", label: "Specialists on Call" },
  ],
} as const;
