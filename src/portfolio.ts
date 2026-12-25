import fair from "./assets/fair.webp";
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
    role: "Sales and event volunteer",
    date: "2024–2025",
    image: festival,
    alt: "Performers onstage during a Vietnamese cultural showcase",
    description: "I spoke with more than 200 visitors a day about Vietnamese culture at charity markets in France. I arranged the displays and adjusted prices as demand changed. Our team raised VND 110 million through workshops and souvenir sales.",
    link: {
      label: "Festival coverage",
      href: "https://en.nhandan.vn/festival-celebrates-vietnamese-cultural-allure-in-france-post150243.html",
    },
  },
  {
    title: "ECOVISION",
    role: "FreshFlow · External relations and finance officer",
    date: "2023–2024",
    image: water,
    alt: "FreshFlow volunteers delivering ceramic water purification systems",
    description: "I wrote sponsorship proposals for a clean water campaign and tracked funding and expenses. We raised VND 45 million and brought ceramic water filters to 70 households in Thanh Hoa.",
  },
  {
    title: "School Christmas Fair",
    role: "Event lead and coordinator",
    date: "2024–2025",
    image: fair,
    alt: "Students at the Singapore International School Christmas Fair booth",
    description: "My classmates and I pooled VND 100,000 each to open a charity booth. I led the planning, managed the budget and organised sales of ice cream floats and s’mores. We earned VND 7 million in net profit for charity.",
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
    role: "Co-author and student researcher",
    description: "At the Academy of Finance, I studied how private companies such as Vingroup contribute to Vietnam’s economy and government revenue. I presented our findings to academic panels and faculty during the 2025–2026 research project.",
  },
];

export const workExperience: ExperienceEntry[] = [
  {
    company: "Square Habitat",
    title: "Real estate intern and team lead · Nantes, France",
    period: "June 2025",
    description: [
      "I led a team of five interns in analysing the housing market and presented property proposals to senior management.",
      "I visited more than 12 properties to assess their condition and value, then advised buyers and sellers on pricing.",
    ],
  },
  {
    company: "FreshFlow",
    title: "External relations and finance officer",
    period: "2023–2024",
    description: [
      "I tailored each proposal to a potential sponsor’s priorities and tracked the project budget, funding prospects and expenses in spreadsheets.",
    ],
  },
];
