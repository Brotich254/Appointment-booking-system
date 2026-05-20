export type Service = {
  id: string;
  name: string;
  description: string;
  durationMins: number;
  price: string;
};

export type StaffMember = {
  id: string;
  name: string;
  title: string;
  rating: string;
};

export type Appointment = {
  id: string;
  customerName: string;
  serviceName: string;
  staffName: string;
  date: string;
  time: string;
  status: "Pending" | "Confirmed" | "Completed";
};

export const services: Service[] = [
  {
    id: "consultation",
    name: "Business Consultation",
    description: "A focused strategy session for founders, freelancers, and small teams.",
    durationMins: 45,
    price: "$75"
  },
  {
    id: "wellness",
    name: "Wellness Session",
    description: "One-on-one coaching for routines, goals, accountability, and reset planning.",
    durationMins: 60,
    price: "$90"
  },
  {
    id: "technical",
    name: "Technical Support",
    description: "Book expert help for setup, troubleshooting, audits, and product guidance.",
    durationMins: 30,
    price: "$50"
  }
];

export const staff: StaffMember[] = [
  { id: "amina", name: "Amina Carter", title: "Senior Consultant", rating: "4.9" },
  { id: "leo", name: "Leo Brooks", title: "Operations Specialist", rating: "4.8" },
  { id: "maya", name: "Maya Chen", title: "Technical Advisor", rating: "5.0" }
];

export const slots = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];

export const appointments: Appointment[] = [
  {
    id: "apt-1001",
    customerName: "Grace Miller",
    serviceName: "Business Consultation",
    staffName: "Amina Carter",
    date: "May 22, 2026",
    time: "10:30",
    status: "Confirmed"
  },
  {
    id: "apt-1002",
    customerName: "Daniel Kim",
    serviceName: "Technical Support",
    staffName: "Maya Chen",
    date: "May 22, 2026",
    time: "14:00",
    status: "Pending"
  },
  {
    id: "apt-1003",
    customerName: "Ruth Adams",
    serviceName: "Wellness Session",
    staffName: "Leo Brooks",
    date: "May 23, 2026",
    time: "09:00",
    status: "Completed"
  }
];
