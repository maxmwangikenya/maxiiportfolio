import { type ProjectCardProps } from "@/components/projects/project-card";
import { type ProjectShowcaseListItem } from "@/components/projects/project-showcase-list";

export const PROJECT_SHOWCASE: ProjectShowcaseListItem[] = [
  {
    index: 0,
    title: "CarbonEdge",
    href: "/projects",
    tags: ["Reactjs", "Nextjs", "MongoDB", "Nodejs", "Express"],
    image: {
      LIGHT: "/images/projects/carbonEdgeprodject.png",
      DARK: "/images/projects/carbonEdgeproject1.png",
    },
  },
  {
    index: 1,
    title: "HRMS",
    href: "/projects",
    tags: ["Reactjs", "Ruby on Rails", "PostgreSQL"],
    image: {
      LIGHT: "/images/projects/hrms.png",
      DARK: "/images/projects/hrms1.png",
    },
  },
];

export const PROJECTS_CARD: ProjectCardProps[] = [
  {
    name: "CarbonEdge",
    favicon: "/images/projects/logos/kanban.ico",
    imageUrl: [
      "/images/projects/carbonEdgeprodject.png",
      "/images/projects/carbonEdgeproject1.png",
    ],
    description:
      "A comprehensive carbon footprint tracking and management platform that helps organizations monitor, analyze, and reduce their environmental impact.",
    sourceCodeHref: "https://github.com/maxmahinda/carbonedge",
    liveWebsiteHref: "https://www.carbonedgeadvisory.com/",
  },
  {
    name: "HRMS",
    favicon: "/images/projects/logos/jsontree.ico",
    imageUrl: ["/images/projects/hrms.png", "/images/projects/hrms1.png"],
    description:
      "A full-featured Human Resource Management System for managing employee records, attendance, payroll, and performance tracking.",
    sourceCodeHref:
      "https://github.com/maxmwangikenya/schoolManagmentSystemBaobab",
    liveWebsiteHref: "https://school-managment-system-baobab.vercel.app/",
  },
];
