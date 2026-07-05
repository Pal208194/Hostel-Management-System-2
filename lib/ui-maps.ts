import type { BadgeTone } from "@/components/ui/badge"
import type {
  AttendanceStatus,
  ComplaintStatus,
  PaymentStatus,
  Priority,
  ResidentStatus,
  RoomStatus,
} from "@/lib/data"

export const roomStatusTone: Record<RoomStatus, BadgeTone> = {
  available: "success",
  partial: "info",
  full: "neutral",
  maintenance: "warning",
}

export const residentStatusTone: Record<ResidentStatus, BadgeTone> = {
  active: "success",
  pending: "warning",
  "checked-out": "neutral",
}

export const paymentStatusTone: Record<PaymentStatus, BadgeTone> = {
  paid: "success",
  pending: "warning",
  overdue: "danger",
}

export const complaintStatusTone: Record<ComplaintStatus, BadgeTone> = {
  open: "danger",
  "in-progress": "warning",
  resolved: "success",
}

export const priorityTone: Record<Priority, BadgeTone> = {
  low: "neutral",
  medium: "info",
  high: "danger",
}

export const attendanceTone: Record<AttendanceStatus, BadgeTone> = {
  present: "success",
  absent: "danger",
  "on-leave": "warning",
}

export function labelize(value: string): string {
  return value.replace(/-/g, " ")
}
