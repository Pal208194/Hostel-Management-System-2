"use client"

import { useMemo, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FilterChips } from "@/components/shared/toolbar"
import {
  complaints as seedComplaints,
  formatDate,
  residentName,
  roomNumber,
  type Complaint,
  type ComplaintStatus,
} from "@/lib/data"
import { complaintStatusTone, priorityTone, labelize } from "@/lib/ui-maps"

type Filter = "all" | ComplaintStatus

const filterOptions: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "open", label: "Open" },
  { key: "in-progress", label: "In progress" },
  { key: "resolved", label: "Resolved" },
]

const priorityRank = { high: 0, medium: 1, low: 2 }

export function ComplaintsView() {
  const [complaints, setComplaints] = useState<Complaint[]>(seedComplaints)
  const [filter, setFilter] = useState<Filter>("all")

  const filtered = useMemo(() => {
    return complaints
      .filter((c) => filter === "all" || c.status === filter)
      .sort((a, b) => priorityRank[a.priority] - priorityRank[b.priority])
  }, [complaints, filter])

  function advance(id: string) {
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c
        if (c.status === "open") return { ...c, status: "in-progress" }
        if (c.status === "in-progress")
          return { ...c, status: "resolved", resolvedAt: new Date().toISOString().slice(0, 10) }
        return c
      }),
    )
  }

  return (
    <div className="flex flex-col gap-5">
      <FilterChips options={filterOptions} value={filter} onChange={setFilter} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {filtered.map((c) => (
          <Card key={c.id} className="flex flex-col gap-3 p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="neutral">{c.category}</Badge>
                  <Badge tone={priorityTone[c.priority]}>{c.priority} priority</Badge>
                </div>
                <h3 className="mt-2 text-sm font-semibold">{c.title}</h3>
              </div>
              <Badge tone={complaintStatusTone[c.status]}>{labelize(c.status)}</Badge>
            </div>

            <p className="text-sm text-muted-foreground">{c.description}</p>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
              <p className="text-xs text-muted-foreground">
                {residentName(c.residentId)} · Room {roomNumber(c.roomId)} · {formatDate(c.createdAt)}
              </p>
              {c.status !== "resolved" ? (
                <Button size="sm" variant="outline" onClick={() => advance(c.id)}>
                  {c.status === "open" ? "Start work" : "Mark resolved"}
                </Button>
              ) : (
                <span className="text-xs text-primary">Resolved {formatDate(c.resolvedAt)}</span>
              )}
            </div>
          </Card>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted-foreground">No complaints in this view.</p>
      ) : null}
    </div>
  )
}
