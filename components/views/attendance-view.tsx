"use client"

import { useState } from "react"
import { UserCheck, UserX, Plane } from "lucide-react"
import { Card } from "@/components/ui/card"
import { StatCard } from "@/components/shared/stat-card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"
import {
  attendance as seedAttendance,
  residentName,
  roomNumber,
  residents,
  type AttendanceRecord,
  type AttendanceStatus,
} from "@/lib/data"

const options: { key: AttendanceStatus; label: string }[] = [
  { key: "present", label: "Present" },
  { key: "absent", label: "Absent" },
  { key: "on-leave", label: "Leave" },
]

export function AttendanceView() {
  const [records, setRecords] = useState<AttendanceRecord[]>(seedAttendance)

  const present = records.filter((r) => r.status === "present").length
  const absent = records.filter((r) => r.status === "absent").length
  const onLeave = records.filter((r) => r.status === "on-leave").length

  function setStatus(id: string, status: AttendanceStatus) {
    setRecords((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)))
  }

  function roomOf(residentId: string) {
    return residents.find((r) => r.id === residentId)?.roomId ?? null
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Present" value={present} icon={UserCheck} />
        <StatCard label="Absent" value={absent} icon={UserX} accent="text-destructive" />
        <StatCard label="On leave" value={onLeave} icon={Plane} accent="text-warning" />
      </div>

      <Card className="overflow-hidden">
        <div className="border-b border-border p-5">
          <p className="text-sm font-semibold">Attendance · Today</p>
          <p className="text-xs text-muted-foreground">Tap a status to update a resident&apos;s attendance.</p>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Resident</TableHead>
              <TableHead>Room</TableHead>
              <TableHead className="text-right">Mark attendance</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.map((rec) => (
              <TableRow key={rec.id}>
                <TableCell className="font-medium">{residentName(rec.residentId)}</TableCell>
                <TableCell className="font-mono text-muted-foreground">
                  {roomNumber(roomOf(rec.residentId))}
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1.5">
                    {options.map((opt) => {
                      const active = rec.status === opt.key
                      const activeClass =
                        opt.key === "present"
                          ? "border-primary/40 bg-primary/15 text-primary"
                          : opt.key === "absent"
                            ? "border-destructive/40 bg-destructive/15 text-destructive"
                            : "border-warning/40 bg-warning/15 text-warning"
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setStatus(rec.id, opt.key)}
                          className={cn(
                            "rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                            active
                              ? activeClass
                              : "border-border bg-background text-muted-foreground hover:bg-muted",
                          )}
                        >
                          {opt.label}
                        </button>
                      )
                    })}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
