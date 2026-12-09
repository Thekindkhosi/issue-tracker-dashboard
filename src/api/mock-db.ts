import type { Issue } from "../constants/issues";

export const initialIssues: Issue[] = [
  {
    id: "ISS-001",
    title: "Fix infinite render loop",
    description: "Investigate unstable effect dependencies.",
    status: "done",
    priority: "high",
    createdAt: "2026-12-01",
  },
  {
    id: "ISS-002",
    title: "Refactor API hooks",
    description: "Separate query and mutation hooks.",
    status: "inProgress",
    priority: "high",
    createdAt: "2026-12-02",
  },
  {
    id: "ISS-003",
    title: "Implement pagination",
    description: "Add pagination to issue listing.",
    status: "todo",
    priority: "medium",
    createdAt: "2026-12-03",
  },
  {
    id: "ISS-004",
    title: "Add error handling",
    description: "Handle failed API requests.",
    status: "todo",
    priority: "high",
    createdAt: "2026-12-04",
  },
  {
    id: "ISS-005",
    title: "Improve dashboard UI",
    description: "Improve component consistency.",
    status: "inProgress",
    priority: "low",
    createdAt: "2026-12-05",
  },
  {
    id: "ISS-006",
    title: "Configure Tailwind",
    description: "Define semantic theme tokens.",
    status: "done",
    priority: "low",
    createdAt: "2026-12-06",
  },
];
