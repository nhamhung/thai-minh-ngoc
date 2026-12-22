import craft from "./assets/craft.webp";
import festival from "./assets/festival.webp";
import water from "./assets/water.webp";
import type { ExperienceEntry, NavigationItem } from "./types/portfolio";

export const navigation: NavigationItem[] = [
  { id: "home", label: "Home", enabled: true },
  { id: "about", label: "About", enabled: true },
  { id: "projects", label: "Selected work", enabled: true },
  { id: "journal", label: "Research", enabled: true },
  { id: "experience", label: "Experience", enabled: true },
];

export const projects = [
  {
    title: "Toucher Arts",
    role: "Sales lead and performer",
    date: "June–July 2025",
    image: festival,
    alt: "Performers onstage during a Vietnamese cultural showcase",
    description: "Led charity-market sales and performed in the sold-out Vibrant Vietnam showcase in Lorient, France. The project raised VND 110 million through workshops and souvenir sales.",
    link: {
      label: "Festival coverage",
      href: "https://en.nhandan.vn/festival-celebrates-vietnamese-cultural-allure-in-france-post150243.html",
    },
  },
  {
    title: "ECOVISION",
    role: "FreshFlow project member",
    date: "2024",
    image: water,
    alt: "FreshFlow volunteers delivering ceramic water purification systems",
    description: "Helped deliver a four-month initiative that raised VND 45 million and supplied ceramic water purification systems to 70 households in Thanh Hoa, Vietnam.",
  },
  {
    title: "The Hands That Keep Traditions Alive",
    role: "Documentary team member",
    date: "July 2025 premiere",
    image: craft,
    alt: "Documentary crew filming Vietnamese artisans in a workshop",
    description: "Helped film and edit a youth-produced documentary on Vietnamese craft heritage. The film sold out both of its premiere screenings in Lorient.",
    link: {
      label: "Read about the project",
      href: "https://ngaynay.vn/toucher-arts-2025-khi-nguoi-tre-mang-viet-nam-ra-the-gioi-va-tro-ve-bang-nhung-se-chia-post164761.html",
    },
  },
];

export const publications = [
  {
    title: "International experience in financial risk management at public universities and lessons for Vietnam",
    authors: "Hy Thi Hai Yen and Thai Minh Ngoc",
    venue: "Journal of Finance and Accounting Research",
    publication: "Issue 303, p. 98",
    month: "January 2026",
    dateTime: "2026-01",
    role: "Research assistance",
    description: "Supported a study of how public universities abroad manage financial risk and what Vietnam could learn from their approaches.",
  },
  {
    title: "Vietnam’s private sector and its impact on economic development",
    authors: "Nguyen Ba Nguyen and Thai Minh Ngoc",
    venue: "Student Scientific Conference Proceedings, Academy of Finance",
    publication: "Faculty of Taxation and Customs, p. 10",
    month: "November 2025",
    dateTime: "2025-11",
    role: "Co-author",
    description: "Co-authored a conference paper examining the contribution of Vietnam’s private sector to the country’s economic development.",
  },
];

export const internships: Omit<ExperienceEntry, "period">[] = [
  {
    company: "Square Habitat",
    title: "Real estate intern · France",
    description: ["Analysed market trends and valued residential properties. Led a five-person intern team in measurements and documentation for more than 12 properties."],
  },
  {
    company: "B. Braun Vietnam",
    title: "Finance intern",
    description: ["Verified invoices and assisted with accounts payable, accounts receivable, and payment workflows."],
  },
  {
    company: "Sheraton",
    title: "Pastry kitchen intern",
    description: ["Assisted with dessert production, plating, and seasonal displays for hotel events."],
  },
];
