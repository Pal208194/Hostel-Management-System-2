"use client"

import { useMemo, useState } from "react"
import {
  LayoutDashboard,
  BedDouble,
  Users,
  Wallet,
  Wrench,
  UserCheck,
  CalendarCheck,
  BarChart3,
  User,
} from "lucide-react"
import { useAuth } from "@/components/providers/auth-provider"
import { Sidebar, type NavItem } from "@/components/layout/sidebar"
import { Topbar } from "@/components/layout/topbar"

import { AdminDashboard } from "@/components/views/admin-dashboard"
import { RoomsView } from "@/components/views/rooms-view"
import { ResidentsView } from "@/components/views/residents-view"
import { FeesView } from "@/components/views/fees-view"
import { ComplaintsView } from "@/components/views/complaints-view"
import { VisitorsView } from "@/components/views/visitors-view"
import { AttendanceView } from "@/components/views/attendance-view"
import { ReportsView } from "@/components/views/reports-view"

import { StudentDashboard } from "@/components/views/student-dashboard"
import { StudentFees } from "@/components/views/student-fees"
import { StudentComplaints } from "@/components/views/student-complaints"
import { StudentProfile } from "@/components/views/student-profile"

const adminNav: NavItem[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "rooms", label: "Rooms & Allocation", icon: BedDouble },
  { key: "residents", label: "Residents", icon: Users },
  { key: "fees", label: "Fees & Payments", icon: Wallet },
  { key: "complaints", label: "Complaints", icon: Wrench },
  { key: "visitors", label: "Visitors", icon: UserCheck },
  { key: "attendance", label: "Attendance", icon: CalendarCheck },
  { key: "reports", label: "Reports", icon: BarChart3 },
]

const studentNav: NavItem[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "fees", label: "My Fees", icon: Wallet },
  { key: "complaints", label: "My Complaints", icon: Wrench },
  { key: "profile", label: "My Profile", icon: User },
]

const titles: Record<string, string> = {
  dashboard: "Dashboard",
  rooms: "Rooms & Allocation",
  residents: "Residents",
  fees: "Fees & Payments",
  complaints: "Complaints & Maintenance",
  visitors: "Visitors",
  attendance: "Attendance",
  reports: "Reports",
  profile: "My Profile",
}

export function AppShell() {
  const { user } = useAuth()
  const [active, setActive] = useState("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const isAdmin = user?.role === "admin"
  const nav = useMemo(() => (isAdmin ? adminNav : studentNav), [isAdmin])

  if (!user) return null

  function renderView() {
    if (isAdmin) {
      switch (active) {
        case "dashboard":
          return <AdminDashboard onNavigate={setActive} />
        case "rooms":
          return <RoomsView />
        case "residents":
          return <ResidentsView />
        case "fees":
          return <FeesView />
        case "complaints":
          return <ComplaintsView />
        case "visitors":
          return <VisitorsView />
        case "attendance":
          return <AttendanceView />
        case "reports":
          return <ReportsView />
        default:
          return <AdminDashboard onNavigate={setActive} />
      }
    }
    // student
    switch (active) {
      case "dashboard":
        return <StudentDashboard onNavigate={setActive} />
      case "fees":
        return <StudentFees />
      case "complaints":
        return <StudentComplaints />
      case "profile":
        return <StudentProfile />
      default:
        return <StudentDashboard onNavigate={setActive} />
    }
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar
        items={nav}
        active={active}
        onSelect={setActive}
        roleLabel={isAdmin ? "Administration" : "Student Portal"}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar title={titles[active] ?? "Dashboard"} onMenu={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 md:p-6 lg:p-8">{renderView()}</main>
      </div>
    </div>
  )
}
