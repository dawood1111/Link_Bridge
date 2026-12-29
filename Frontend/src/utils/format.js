import { formatDistanceToNow } from "date-fns";

// Pictures come from the API. In the demo they are part of the page.
export const imageUrl = (path) =>
  import.meta.env.VITE_DEMO ? path : `http://localhost:5194${path}`;
export const timeAgo = (date) =>
  formatDistanceToNow(new Date(date), { addSuffix: true });
export const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-GB", { dateStyle: "medium" });
export const formatBudget = ({ minBudget, maxBudget }) =>
  `${Number(minBudget).toLocaleString("en-US")} to ${Number(maxBudget).toLocaleString("en-US")} USD`;

// The numbers are the ones the API uses.
export const statuses = [
  { value: 0, label: "Pending", style: "bg-[#FFF3D6] text-[#6B4700]" },
  { value: 1, label: "In progress", style: "bg-[#D9E6FF] text-brand-dark" },
  { value: 2, label: "Completed", style: "bg-[#DDF3E3] text-[#075C2D]" },
  { value: 3, label: "Cancelled", style: "bg-red-50 text-red-800" },
];
