// -------------------------------------------------------------------
// Mock data layer for the Hostelly hostel management system.
// This mirrors the MySQL schema in /database/schema.sql so you can swap
// these arrays for real queries later without changing the UI.
// -------------------------------------------------------------------

export type Role = "admin" | "student"

export type UserAccount = {
  id: string
  name: string
  email: string
  role: Role
  // studentId links a student account to a resident record
  studentId?: string
}

export type RoomStatus = "available" | "partial" | "full" | "maintenance"

export type Room = {
  id: string
  number: string
  block: string
  floor: number
  type: "Single" | "Double" | "Triple" | "Dormitory"
  capacity: number
  occupied: number
  monthlyRent: number
  status: RoomStatus
}

export type ResidentStatus = "active" | "checked-out" | "pending"

export type Resident = {
  id: string
  name: string
  email: string
  phone: string
  gender: "Male" | "Female"
  course: string
  year: number
  roomId: string | null
  guardian: string
  guardianPhone: string
  checkIn: string
  status: ResidentStatus
}

export type PaymentStatus = "paid" | "pending" | "overdue"

export type FeeRecord = {
  id: string
  residentId: string
  period: string // e.g. "May 2026"
  amount: number
  dueDate: string
  paidDate: string | null
  method: "Card" | "UPI" | "Bank Transfer" | "Cash" | null
  status: PaymentStatus
}

export type ComplaintCategory = "Electrical" | "Plumbing" | "Furniture" | "Cleaning" | "Internet" | "Other"
export type ComplaintStatus = "open" | "in-progress" | "resolved"
export type Priority = "low" | "medium" | "high"

export type Complaint = {
  id: string
  residentId: string
  roomId: string | null
  category: ComplaintCategory
  title: string
  description: string
  priority: Priority
  status: ComplaintStatus
  createdAt: string
  resolvedAt: string | null
}

export type Visitor = {
  id: string
  name: string
  visitingResidentId: string
  relation: string
  phone: string
  purpose: string
  checkIn: string
  checkOut: string | null
}

export type AttendanceStatus = "present" | "absent" | "on-leave"

export type AttendanceRecord = {
  id: string
  residentId: string
  date: string
  status: AttendanceStatus
}

// -------------------------------------------------------------------
// Accounts (mock auth)
// -------------------------------------------------------------------

export const accounts: UserAccount[] = [
  { id: "u-admin", name: "Warden Admin", email: "admin@hostelly.edu", role: "admin" },
  { id: "u-arjun", name: "Arjun Mehta", email: "arjun@hostelly.edu", role: "student", studentId: "r-001" },
]

// -------------------------------------------------------------------
// Rooms
// -------------------------------------------------------------------

export const rooms: Room[] = [
  { id: "r-101", number: "A-101", block: "A", floor: 1, type: "Double", capacity: 2, occupied: 2, monthlyRent: 6500, status: "full" },
  { id: "r-102", number: "A-102", block: "A", floor: 1, type: "Double", capacity: 2, occupied: 1, monthlyRent: 6500, status: "partial" },
  { id: "r-103", number: "A-103", block: "A", floor: 1, type: "Single", capacity: 1, occupied: 1, monthlyRent: 9000, status: "full" },
  { id: "r-201", number: "A-201", block: "A", floor: 2, type: "Triple", capacity: 3, occupied: 2, monthlyRent: 5200, status: "partial" },
  { id: "r-202", number: "A-202", block: "A", floor: 2, type: "Double", capacity: 2, occupied: 0, monthlyRent: 6500, status: "available" },
  { id: "r-301", number: "B-301", block: "B", floor: 3, type: "Dormitory", capacity: 6, occupied: 4, monthlyRent: 3800, status: "partial" },
  { id: "r-302", number: "B-302", block: "B", floor: 3, type: "Single", capacity: 1, occupied: 0, monthlyRent: 9000, status: "maintenance" },
  { id: "r-303", number: "B-303", block: "B", floor: 3, type: "Double", capacity: 2, occupied: 2, monthlyRent: 6500, status: "full" },
  { id: "r-401", number: "C-401", block: "C", floor: 4, type: "Triple", capacity: 3, occupied: 3, monthlyRent: 5200, status: "full" },
  { id: "r-402", number: "C-402", block: "C", floor: 4, type: "Double", capacity: 2, occupied: 1, monthlyRent: 6500, status: "partial" },
]

// -------------------------------------------------------------------
// Residents
// -------------------------------------------------------------------

export const residents: Resident[] = [
  { id: "r-001", name: "Arjun Mehta", email: "arjun@hostelly.edu", phone: "+91 98200 11223", gender: "Male", course: "B.Tech CSE", year: 2, roomId: "r-101", guardian: "Rakesh Mehta", guardianPhone: "+91 98111 22334", checkIn: "2025-07-15", status: "active" },
  { id: "r-002", name: "Vikram Singh", email: "vikram@hostelly.edu", phone: "+91 98200 44556", gender: "Male", course: "B.Tech ECE", year: 3, roomId: "r-101", guardian: "Harpreet Singh", guardianPhone: "+91 98111 55667", checkIn: "2024-08-01", status: "active" },
  { id: "r-003", name: "Neha Kulkarni", email: "neha@hostelly.edu", phone: "+91 98200 77889", gender: "Female", course: "B.Sc Physics", year: 1, roomId: "r-102", guardian: "Suresh Kulkarni", guardianPhone: "+91 98111 88990", checkIn: "2025-07-20", status: "active" },
  { id: "r-004", name: "Rahul Verma", email: "rahul@hostelly.edu", phone: "+91 98200 22110", gender: "Male", course: "B.Com", year: 2, roomId: "r-103", guardian: "Anil Verma", guardianPhone: "+91 98111 33221", checkIn: "2025-06-30", status: "active" },
  { id: "r-005", name: "Priya Nair", email: "priya@hostelly.edu", phone: "+91 98200 33445", gender: "Female", course: "BBA", year: 3, roomId: "r-201", guardian: "Manoj Nair", guardianPhone: "+91 98111 66778", checkIn: "2024-07-25", status: "active" },
  { id: "r-006", name: "Sana Sheikh", email: "sana@hostelly.edu", phone: "+91 98200 55667", gender: "Female", course: "B.Tech IT", year: 2, roomId: "r-201", guardian: "Imran Sheikh", guardianPhone: "+91 98111 99001", checkIn: "2025-07-18", status: "active" },
  { id: "r-007", name: "Karan Patel", email: "karan@hostelly.edu", phone: "+91 98200 66778", gender: "Male", course: "B.Tech Mech", year: 4, roomId: "r-301", guardian: "Dinesh Patel", guardianPhone: "+91 98111 00112", checkIn: "2023-08-10", status: "active" },
  { id: "r-008", name: "Aditya Rao", email: "aditya@hostelly.edu", phone: "+91 98200 77880", gender: "Male", course: "B.Sc Maths", year: 1, roomId: "r-301", guardian: "Gopal Rao", guardianPhone: "+91 98111 11220", checkIn: "2025-07-22", status: "active" },
  { id: "r-009", name: "Meera Iyer", email: "meera@hostelly.edu", phone: "+91 98200 88991", gender: "Female", course: "B.A English", year: 2, roomId: "r-303", guardian: "Ramesh Iyer", guardianPhone: "+91 98111 22331", checkIn: "2025-07-12", status: "active" },
  { id: "r-010", name: "Farhan Khan", email: "farhan@hostelly.edu", phone: "+91 98200 99002", gender: "Male", course: "B.Tech CSE", year: 3, roomId: "r-401", guardian: "Yusuf Khan", guardianPhone: "+91 98111 33442", checkIn: "2024-08-05", status: "active" },
  { id: "r-011", name: "Divya Menon", email: "divya@hostelly.edu", phone: "+91 98200 10111", gender: "Female", course: "BBA", year: 1, roomId: "r-402", guardian: "Prakash Menon", guardianPhone: "+91 98111 44553", checkIn: "2025-07-28", status: "pending" },
  { id: "r-012", name: "Sameer Joshi", email: "sameer@hostelly.edu", phone: "+91 98200 12122", gender: "Male", course: "B.Com", year: 2, roomId: null, guardian: "Vinod Joshi", guardianPhone: "+91 98111 55664", checkIn: "2025-05-30", status: "checked-out" },
]

// -------------------------------------------------------------------
// Fees
// -------------------------------------------------------------------

export const fees: FeeRecord[] = [
  { id: "f-001", residentId: "r-001", period: "May 2026", amount: 6500, dueDate: "2026-05-05", paidDate: "2026-05-03", method: "UPI", status: "paid" },
  { id: "f-002", residentId: "r-001", period: "Jun 2026", amount: 6500, dueDate: "2026-06-05", paidDate: null, method: null, status: "pending" },
  { id: "f-003", residentId: "r-002", period: "May 2026", amount: 6500, dueDate: "2026-05-05", paidDate: "2026-05-04", method: "Card", status: "paid" },
  { id: "f-004", residentId: "r-002", period: "Jun 2026", amount: 6500, dueDate: "2026-06-05", paidDate: null, method: null, status: "pending" },
  { id: "f-005", residentId: "r-003", period: "May 2026", amount: 6500, dueDate: "2026-05-05", paidDate: null, method: null, status: "overdue" },
  { id: "f-006", residentId: "r-004", period: "May 2026", amount: 9000, dueDate: "2026-05-05", paidDate: "2026-05-01", method: "Bank Transfer", status: "paid" },
  { id: "f-007", residentId: "r-005", period: "May 2026", amount: 5200, dueDate: "2026-05-05", paidDate: "2026-05-06", method: "UPI", status: "paid" },
  { id: "f-008", residentId: "r-006", period: "May 2026", amount: 5200, dueDate: "2026-05-05", paidDate: null, method: null, status: "overdue" },
  { id: "f-009", residentId: "r-007", period: "May 2026", amount: 3800, dueDate: "2026-05-05", paidDate: "2026-05-02", method: "Cash", status: "paid" },
  { id: "f-010", residentId: "r-008", period: "May 2026", amount: 3800, dueDate: "2026-05-05", paidDate: null, method: null, status: "pending" },
  { id: "f-011", residentId: "r-009", period: "May 2026", amount: 6500, dueDate: "2026-05-05", paidDate: "2026-05-05", method: "UPI", status: "paid" },
  { id: "f-012", residentId: "r-010", period: "May 2026", amount: 5200, dueDate: "2026-05-05", paidDate: null, method: null, status: "overdue" },
  { id: "f-013", residentId: "r-011", period: "May 2026", amount: 6500, dueDate: "2026-05-05", paidDate: null, method: null, status: "pending" },
]

// -------------------------------------------------------------------
// Complaints
// -------------------------------------------------------------------

export const complaints: Complaint[] = [
  { id: "c-001", residentId: "r-001", roomId: "r-101", category: "Internet", title: "Wi-Fi keeps dropping in the evening", description: "The connection is unstable between 7 PM and 10 PM every day.", priority: "medium", status: "in-progress", createdAt: "2026-06-28", resolvedAt: null },
  { id: "c-002", residentId: "r-003", roomId: "r-102", category: "Plumbing", title: "Leaking tap in washroom", description: "The hot water tap does not close fully and keeps dripping.", priority: "high", status: "open", createdAt: "2026-07-01", resolvedAt: null },
  { id: "c-003", residentId: "r-005", roomId: "r-201", category: "Electrical", title: "Ceiling fan making noise", description: "The fan rattles at high speed and needs servicing.", priority: "low", status: "resolved", createdAt: "2026-06-20", resolvedAt: "2026-06-24" },
  { id: "c-004", residentId: "r-007", roomId: "r-301", category: "Furniture", title: "Broken study chair", description: "One of the study chairs has a cracked leg and is unsafe.", priority: "medium", status: "open", createdAt: "2026-07-02", resolvedAt: null },
  { id: "c-005", residentId: "r-009", roomId: "r-303", category: "Cleaning", title: "Corridor not cleaned", description: "The third floor corridor has not been swept for two days.", priority: "low", status: "resolved", createdAt: "2026-06-30", resolvedAt: "2026-07-01" },
  { id: "c-006", residentId: "r-010", roomId: "r-401", category: "Electrical", title: "Power socket not working", description: "The socket near the study desk has no power.", priority: "high", status: "in-progress", createdAt: "2026-07-03", resolvedAt: null },
]

// -------------------------------------------------------------------
// Visitors
// -------------------------------------------------------------------

export const visitors: Visitor[] = [
  { id: "v-001", name: "Rakesh Mehta", visitingResidentId: "r-001", relation: "Father", phone: "+91 98111 22334", purpose: "Weekend visit", checkIn: "2026-07-04T10:30", checkOut: "2026-07-04T16:00" },
  { id: "v-002", name: "Suresh Kulkarni", visitingResidentId: "r-003", relation: "Father", phone: "+91 98111 88990", purpose: "Dropping supplies", checkIn: "2026-07-05T09:15", checkOut: null },
  { id: "v-003", name: "Ananya Nair", visitingResidentId: "r-005", relation: "Sister", phone: "+91 98111 66779", purpose: "Casual visit", checkIn: "2026-07-05T11:00", checkOut: null },
  { id: "v-004", name: "Yusuf Khan", visitingResidentId: "r-010", relation: "Father", phone: "+91 98111 33442", purpose: "Fee discussion", checkIn: "2026-07-03T14:00", checkOut: "2026-07-03T15:30" },
  { id: "v-005", name: "Ramesh Iyer", visitingResidentId: "r-009", relation: "Father", phone: "+91 98111 22331", purpose: "Weekend visit", checkIn: "2026-07-04T12:00", checkOut: "2026-07-04T18:00" },
]

// -------------------------------------------------------------------
// Attendance (today)
// -------------------------------------------------------------------

export const attendance: AttendanceRecord[] = [
  { id: "a-001", residentId: "r-001", date: "2026-07-05", status: "present" },
  { id: "a-002", residentId: "r-002", date: "2026-07-05", status: "present" },
  { id: "a-003", residentId: "r-003", date: "2026-07-05", status: "on-leave" },
  { id: "a-004", residentId: "r-004", date: "2026-07-05", status: "present" },
  { id: "a-005", residentId: "r-005", date: "2026-07-05", status: "absent" },
  { id: "a-006", residentId: "r-006", date: "2026-07-05", status: "present" },
  { id: "a-007", residentId: "r-007", date: "2026-07-05", status: "present" },
  { id: "a-008", residentId: "r-008", date: "2026-07-05", status: "present" },
  { id: "a-009", residentId: "r-009", date: "2026-07-05", status: "on-leave" },
  { id: "a-010", residentId: "r-010", date: "2026-07-05", status: "present" },
]

// -------------------------------------------------------------------
// Helpers
// -------------------------------------------------------------------
type RegistrationInput = {
  name: string
  email: string
  phone: string
  gender: "Male" | "Female"
  course: string
  year: number
  guardian: string
  guardianPhone: string
}

export function registerStudent(input: RegistrationInput): UserAccount {
  const nextResidentNum = residents.length + 1
  const residentId = `r-${String(nextResidentNum).padStart(3, "0")}`

  const newResident: Resident = {
    id: residentId,
    name: input.name,
    email: input.email,
    phone: input.phone,
    gender: input.gender,
    course: input.course,
    year: input.year,
    roomId: null,
    guardian: input.guardian,
    guardianPhone: input.guardianPhone,
    checkIn: new Date().toISOString().slice(0, 10),
    status: "pending",
  }
  residents.push(newResident)

  const newAccount: UserAccount = {
    id: `u-${residentId}`,
    name: input.name,
    email: input.email,
    role: "student",
    studentId: residentId,
  }
  accounts.push(newAccount)

  return newAccount
} 
export function residentName(id: string | null): string {
  if (!id) return "—"
  return residents.find((r) => r.id === id)?.name ?? "Unknown"
}

export function roomNumber(id: string | null): string {
  if (!id) return "Unassigned"
  return rooms.find((r) => r.id === id)?.number ?? "Unknown"
}

export function formatCurrency(value: number): string {
  return "\u20B9" + value.toLocaleString("en-IN")
}

export function formatDate(value: string | null): string {
  if (!value) return "—"
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
}

export function formatDateTime(value: string | null): string {
  if (!value) return "—"
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })
}
