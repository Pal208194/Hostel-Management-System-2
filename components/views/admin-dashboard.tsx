"use client"

import {
  BedDouble,
  Users,
  Wallet,
  Wrench,
  DoorOpen,
  UserCheck,
} from "lucide-react"
import { StatCard } from "@/components/shared/stat-card"
import { BarRow } from "@/components/shared/bars"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  attendance,
  complaints,
  fees,
  formatCurrency,
  formatDate,
  residentName,
  residents,
  roomNumber,
  rooms,
} from "@/lib/data"
import { complaintStatusTone, priorityTone, labelize } from "@/lib/ui-maps"

const CURRENT_PERIOD = "May 2026"

export function AdminDashboard() {
  const totalBeds = rooms.reduce((s, r) => s + r.capacity, 0)
  const occupiedBeds = rooms.reduce((s, r) => s + r.occupied, 0)
  const occupancyPct = Math.round((occupiedBeds / totalBeds) * 100)
  const activeResidents = residents.filter((r) => r.status === "active").length

  const periodFees = fees.filter((f) => f.period === CURRENT_PERIOD)
  const collected = periodFees.filter((f) => f.status === "paid").reduce((s, f) => s + f.amount, 0)
  const pending = periodFees
    .filter((f) => f.status !== "paid")
    .reduce((s, f) => s + f.amount, 0)

  const openComplaints = complaints.filter((c) => c.status !== "resolved").length
  const presentToday = attendance.filter((a) => a.status === "present").length

  // Occupancy per block
  const blocks = Array.from(new Set(rooms.map((r) => r.block))).sort()
  const blockData = blocks.map((b) => {
    const bRooms = rooms.filter((r) => r.block === b)
    return {
      block: `Block ${b}`,
      occupied: bRooms.reduce((s, r) => s + r.occupied, 0),
      capacity: bRooms.reduce((s, r) => s + r.capacity, 0),
    }
  })
  const maxBlockCap = Math.max(...blockData.map((b) => b.capacity))

  const recentComplaints = [...complaints]
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .slice(0, 5)

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          label="Bed occupancy"
          value={`${occupancyPct}%`}
          hint={`${occupiedBeds} of ${totalBeds} beds filled`}
          icon={BedDouble}
        />
        <StatCard
          label="Active residents"
          value={activeResidents}
          hint={`${rooms.length} rooms across ${blocks.length} blocks`}
          icon={Users}
          accent="text-chart-2"
        />
        <StatCard
          label={`Collected (${CURRENT_PERIOD})`}
          value={formatCurrency(collected)}
          hint={`${formatCurrency(pending)} pending`}
          icon={Wallet}
          accent="text-primary"
        />
        <StatCard
          label="Open complaints"
          value={openComplaints}
          hint="Needs attention"
          icon={Wrench}
          accent="text-warning"
        />
        <StatCard
          label="Visitors inside"
          value={2}
          hint="Currently on premises"
          icon={DoorOpen}
          accent="text-chart-4"
        />
        <StatCard
          label="Present today"
          value={`${presentToday}/${attendance.length}`}
          hint="Attendance marked"
          icon={UserCheck}
          accent="text-primary"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Occupancy by block</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {blockData.map((b) => (
              <BarRow
                key={b.block}
                label={b.block}
                value={b.occupied}
                max={maxBlockCap}
                caption={`${b.occupied}/${b.capacity} beds`}
              />
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Fee collection · {CURRENT_PERIOD}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {(["paid", "pending", "overdue"] as const).map((status) => {
              const amount = periodFees
                .filter((f) => f.status === status)
                .reduce((s, f) => s + f.amount, 0)
              const total = periodFees.reduce((s, f) => s + f.amount, 0)
              const tone =
                status === "paid"
                  ? "bg-primary"
                  : status === "pending"
                    ? "bg-warning"
                    : "bg-destructive"
              return (
                <BarRow
                  key={status}
                  label={status[0].toUpperCase() + status.slice(1)}
                  value={amount}
                  max={total}
                  caption={formatCurrency(amount)}
                  barClassName={tone}
                />
              )
            })}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent complaints</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col divide-y divide-border">
          {recentComplaints.map((c) => (
            <div key={c.id} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{c.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {residentName(c.residentId)} · Room {roomNumber(c.roomId)} · {formatDate(c.createdAt)}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Badge tone={priorityTone[c.priority]}>{c.priority}</Badge>
                <Badge tone={complaintStatusTone[c.status]}>{labelize(c.status)}</Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
