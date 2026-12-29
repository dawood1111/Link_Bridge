// Answers the API calls with sample data, so the demo works without a server.
// Used only by "npm run build:demo". Everything stays in the visitor's browser.
import site from "../Images/site.webp";
import planning from "../Images/planning.webp";
import network from "../Images/work-network.webp";
import construction from "../Images/work-construction.webp";
import pdf1 from "./quotation-1.pdf";
import pdf2 from "./quotation-2.pdf";

const ago = (hours) => new Date(Date.now() - hours * 36e5).toISOString();
const inDays = (days) => new Date(Date.now() + days * 864e5).toISOString();
const person = (name, id) => ({
  id,
  userName: name,
  email: `${name.toLowerCase().replace(/ /g, ".")}@example.com`,
  phoneNumber: "0555 0100",
  role: "User",
});
const me = person("Sample client", "me");

const project = (id, owner, title, category, location, text, low, high, hours, status, images) => ({
  id,
  projectTitle: title,
  projectCategory: category,
  projectLocation: location,
  projectDescription: text,
  minBudget: low,
  maxBudget: high,
  startDate: inDays(20),
  endDate: inDays(90),
  postDate: ago(hours),
  projectStatus: status,
  user: owner,
  userId: owner.id,
  images: images.map((image) => ({ image })),
  quotationRequests: [],
});

function quotation(id, company, items, extra) {
  return {
    id,
    companyName: company,
    companyLogo: "",
    financialItems: items,
    discountPercentage: 0,
    taxPercentage: 15,
    taxLabel: "VAT",
    currency: "USD",
    aboutCompany: { userId: `company-${id}` },
    ...extra,
  };
}

const cabling = (price, rack) => [
  { description: "Cabling and sockets", unit: "pcs", quantity: 40, unitPrice: price },
  { description: "Rack and setup", unit: "pcs", quantity: 1, unitPrice: rack },
];

const office = project(1, me, "Network for a new office", "IT Solutions", "Amman", "Cabling, a rack and Wi-Fi for 40 desks on one floor.", 4000, 7000, 7, 0, [network, planning]);
office.quotationRequests = [
  quotation(1, "Sample Networks", cabling(85, 1200), { date: ago(6), pdFurl: pdf1, deliveryTimeline: "3 weeks", paymentTerms: "50% now, 50% on delivery" }),
  quotation(2, "Example Systems", cabling(72, 1100), { date: ago(7), pdFurl: pdf2, discountPercentage: 5, deliveryTimeline: "6 weeks", paymentTerms: "30% now, 70% on delivery" }),
];

const data = {
  projects: [
    office,
    project(2, person("Sample owner", "u2"), "Office extension, two floors", "Construction", "Irbid", "Concrete and steel work for two new floors on an existing building.", 40000, 65000, 20, 0, [site]),
    project(3, person("Example owner", "u3"), "Tunnel lighting repair", "Construction", "Aqaba", "Replace the lights and cables along 800 metres of tunnel.", 18000, 26000, 44, 1, [construction]),
    project(4, person("Sample shop", "u4"), "Online booking page", "Programming", "Zarqa", "A page where customers choose a time and get a reminder.", 1500, 3000, 70, 0, []),
  ],
  notifications: [
    { id: 1, senderName: "Example Systems", message: "has submitted quotation for your project", sentAt: ago(7) },
    { id: 2, senderName: "Sample Networks", message: "has submitted quotation for your project", sentAt: ago(6) },
  ],
  companies: [
    { id: 1, companyName: "Sample Networks", solutionType: "IT solutions", companySize: 25, startedAt: "2015-01-01", address: "Amman", contactNumber: "0555 0101" },
    { id: 2, companyName: "Example Systems", solutionType: "IT solutions", companySize: 60, startedAt: "2009-01-01", address: "Irbid", contactNumber: "0555 0102" },
    { id: 3, companyName: "Sample Builders", solutionType: "Construction", companySize: 140, startedAt: "1998-01-01", address: "Zarqa", contactNumber: "0555 0103" },
  ],
};

function answer(url, options) {
  const query = url.searchParams;
  const name = url.pathname.split("/").pop();
  const body =
    typeof options.body === "string" ? JSON.parse(options.body) : options.body;

  switch (name) {
    case "GetProjects":
      return data.projects;
    case "GetUserProjects":
      return data.projects.filter((item) => item.userId === me.id);
    case "GetLogedUser":
      return me;
    case "GetNotifications":
      return data.notifications;
    case "GetAllCompanies":
      return data.companies;
    case "GetCompanyProfile": {
      const text = (query.get("CompanyName") ?? "").toLowerCase();
      return data.companies.filter((item) => item.companyName.toLowerCase().includes(text));
    }
    case "Notification":
      data.notifications = data.notifications.filter((item) => item.id !== Number(query.get("id")));
      return {};
    case "DeleteQuotationsRequest":
      data.projects = data.projects.map((item) => ({
        ...item,
        quotationRequests: item.quotationRequests.filter((q) => q.id !== Number(query.get("Id"))),
      }));
      return {};
    case "PostProjects": {
      const text = (key) => body.get(key);
      const added = project(Date.now(), me, text("ProjectTitle"), text("ProjectCategory"), text("ProjectLocation"), text("ProjectDescription"), text("MinBudget"), text("MaxBudget"), 0, Number(text("ProjectStatus")), body.getAll("ImagesList").map((file) => URL.createObjectURL(file)));
      data.projects = [{ ...added, startDate: text("StartDate"), endDate: text("EndDate") }, ...data.projects];
      return true;
    }
    case "generate": {
      const added = {
        ...quotation(Date.now(), "Your company", body.financialItems, {}),
        discountPercentage: body.discountPercentage,
        taxPercentage: body.taxPercentage,
        currency: body.currency,
        deliveryTimeline: body.deliveryTimeline,
        paymentTerms: body.paymentTerms,
        date: ago(0),
      };
      data.projects = data.projects.map((item) =>
        item.id === body.projectId
          ? { ...item, quotationRequests: [added, ...item.quotationRequests] }
          : item,
      );
      data.notifications = [
        { id: added.id, senderName: "Your company", message: "has submitted quotation for your project", sentAt: ago(0) },
        ...data.notifications,
      ];
      return "Generated Successfully";
    }
    default:
      return {}; // signing in, signing up, signing out and sending notifications
  }
}

const realFetch = window.fetch.bind(window);
window.fetch = async (input, options = {}) => {
  const url = new URL(input, window.location.href);
  if (url.port !== "5194") return realFetch(input, options);
  await new Promise((resolve) => setTimeout(resolve, 150));
  return new Response(JSON.stringify(answer(url, options)));
};
