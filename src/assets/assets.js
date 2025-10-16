// src/assets/assets.js

// Import your SVGs
import logo from "./logo.svg";
import check_icon from "./check_icon.svg";
import pending_icon from "./pending_icon.svg";
import caution_icon from "./caution_icon.svg";
import location_icon from "./location_icon.svg";

// Cities
export const cityList = ["Chennai", "Bangalore", "Hyderabad", "Mumbai"];

// Assets
export const assets = {
  logo,
  check_icon,
  pending_icon,
  caution_icon,
  location_icon,
};

// --------------------- Menu Links ---------------------

// Worker menu links (role-specific)
export const workerMenuLinks = [
  { name: "Dashboard", path: "/worker" },
  { name: "All Tasks", path: "/worker/all-tasks" },
  { name: "My Tasks", path: "/worker/my-tasks" },
  { name: "Completed", path: "/worker/completed-tasks" },
];

// Officer menu links
export const officerMenuLinks = [
  { name: "Dashboard", path: "/officer" },
  { name: "All Tasks", path: "/officer/all-tasks" },
  { name: "Manage Tasks", path: "/officer/manage-tasks" },
  { name: "Manage Workers", path: "/officer/manage-workers" },
  { name: "Role Management", path: "/officer/role-management" },
];

// Volunteer menu links
// legacy volunteer/citizen menus removed in current app
export const menuLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/#about" },
  { name: "Services", path: "/#services" },
  { name: "Contact", path: "/#contact" },
];
// --------------------- Dummy Users ---------------------

export const dummyUsers = [
  {
    id: "u001",
    name: "Kamesh Kun",
    email: "kamesh@example.com",
    phone: "1234567890",
    role: "citizen",
    location: "Chennai",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    points: 0,
  },
  {
    id: "u002",
    name: "Anitha R",
    email: "anitha@example.com",
    phone: "9876543210",
    role: "citizen",
    location: "Hyderabad",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    points: 0,
  },
  {
    id: "o001",
    name: "Officer Raj",
    email: "raj.officer@example.com",
    phone: "1122334455",
    role: "officer",
    location: "Kavaraipettai",
    photo: "https://randomuser.me/api/portraits/men/12.jpg",
    designation: "Assistant Engineer",
    department: "Public Works Department",
    officeAddress: "PWD Office, Mount Road, Chennai",
    experience: "8 years",
    points: 0,
  },
  {
    id: "o002",
    name: "Officer Priya",
    email: "priya.officer@example.com",
    phone: "9988776655",
    role: "officer",
    location: "Hyderabad",
    photo: "https://randomuser.me/api/portraits/women/65.jpg",
    designation: "Sanitation Officer",
    department: "Municipal Corporation",
    officeAddress: "Ward Office, Banjara Hills, Hyderabad",
    experience: "5 years",
    points: 0,
  },
];

// --------------------- Dummy Complaint Data ---------------------

export const dummyComplaintData = [
  {
    id: "c001",
    user: "u001",
    name: "Kamesh Kun",
    phone: "1234567890",
    complain: "Pothole near Market Road",
    description: "Huge pothole causing traffic jams during peak hours.",
    category: "Road",
    image: logo,
    location: "Chennai",
    manualLocation: "Market Road, near City Mall",
    status: "pending",
    priority: "High",
    createdAt: "2025-09-01T08:26:00.000Z",
    upvotes: 3,
    latitude: null,
    longitude: null,
    volunteers: [
      { id: "v001", name: "Volunteer A" },
      { id: "v002", name: "Volunteer B" },
    ],
  },
  {
    id: "c002",
    user: "u001",
    name: "Kamesh Kun",
    phone: "1234567890",
    complain: "Streetlight flickering",
    description: "Streetlight near park is flickering and unsafe at night.",
    category: "Lighting",
    image: caution_icon,
    location: "Kavaraipettai",
    manualLocation: "Central Park Lane, opposite playground",
    status: "in-progress",
    priority: "Medium",
    createdAt: "2025-09-02T10:15:00.000Z",
    upvotes: 5,
    latitude: null,
    longitude: null,
    volunteers: [],
  },
  {
    id: "c003",
    user: "u002",
    name: "Anitha R",
    phone: "9876543210",
    complain: "Overflowing garbage bin",
    description: "Garbage bin not cleared for 2 days, creating foul smell.",
    category: "Waste",
    image: pending_icon,
    location: "Hyderabad",
    manualLocation: "Near Banjara Hills Bus Stop",
    status: "resolved",
    priority: "Low",
    createdAt: "2025-09-03T19:45:00.000Z",
    upvotes: 2,
    latitude: null,
    longitude: null,
    volunteers: [{ id: "v003", name: "Volunteer C" }],
  },
];

// --------------------- Dashboard Data ---------------------

export const dummyDashboardData = {
  totalComplaints: dummyComplaintData.length,
  pendingComplaints: dummyComplaintData.filter((c) => c.status === "pending")
    .length,
  resolvedComplaints: dummyComplaintData.filter((c) => c.status === "resolved")
    .length,
  inProgressComplaints: dummyComplaintData.filter(
    (c) => c.status === "in-progress"
  ).length,
  recentComplaints: dummyComplaintData.slice(0, 2),
};

// --------------------- Helper Functions ---------------------

export const getUserById = (id) => dummyUsers.find((u) => u.id === id);
export const getComplaintById = (id) =>
  dummyComplaintData.find((c) => c.id === id);

export const addPointsToUser = (userId, points) => {
  const user = getUserById(userId);
  if (!user) return null;
  user.points = (user.points || 0) + points;
  return user;
};

export const addComplaint = (complaint) => {
  if (!complaint.id) {
    const next = dummyComplaintData.length + 1;
    complaint.id = `c${String(next).padStart(3, "0")}`;
  }
  dummyComplaintData.unshift(complaint);
  updateDashboard();
  return complaint;
};

export const upvoteComplaint = (complaintId, voterId) => {
  const c = getComplaintById(complaintId);
  if (!c) return null;
  c.upvotes = (c.upvotes || 0) + 1;
  addPointsToUser(c.user, 2);
  addPointsToUser(voterId, 1);
  updateDashboard();
  return c;
};

export const updateDashboard = () => {
  dummyDashboardData.totalComplaints = dummyComplaintData.length;
  dummyDashboardData.pendingComplaints = dummyComplaintData.filter(
    (c) => c.status === "pending"
  ).length;
  dummyDashboardData.resolvedComplaints = dummyComplaintData.filter(
    (c) => c.status === "resolved"
  ).length;
  dummyDashboardData.inProgressComplaints = dummyComplaintData.filter(
    (c) => c.status === "in-progress"
  ).length;
  dummyDashboardData.recentComplaints = dummyComplaintData.slice(0, 2);
};
