import type { PageCardItemInterface } from "@/page-interfaces/PageCardItemInterface";

// The page card items dispay at the home page
export const PageCardItems: PageCardItemInterface[] = [
  {
    title: "Dashboard",
    text: "Check the numbers of Jobs, News, Tickets and Absences.",
    link: "/employee-portal/dashboard",
    icon: "icon-[tabler--layout-dashboard]"
  },
  {
    title: "Team",
    text: "Check the team members.",
    link: "/employee-portal/team",
    icon: "icon-[tabler--users]"
  },
  {
    title: "Jobs",
    text: "Create, delete, view and download job descriptions.",
    link: "/employee-portal/jobs",
    icon: "icon-[tabler--briefcase]"
  },
  {
    title: "News",
    text: "Create, delete, view and download news post.",
    link: "/employee-portal/news",
    icon: "icon-[tabler--news]"
  },
  {
    title: "Service Desk",
    text: "Create, delete and view service desk tickets.",
    link: "/employee-portal/service-desk",
    icon: "icon-[tabler--lifebuoy]"
  },
  {
    title: "Absence",
    text: "Create, delete and view absences.",
    link: "/employee-portal/absence",
    icon: "icon-[tabler--calendar-off]"
  },
  {
    title: "Contact",
    text: "Check the contact details.",
    link: "/employee-portal/contact",
    icon: "icon-[tabler--address-book]"
  },
  {
    title: "Profile settings",
    text: "Edit the profile information.",
    link: "/employee-portal/profile",
    icon: "icon-[tabler--settings]"
  }
];
