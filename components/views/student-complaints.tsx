"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"
import { useAuth } from "@/components/providers/auth-provider"
import {
  complaints as seedComplaints,
  formatDate,
  residents,
  type Complaint,
  type ComplaintCategory,
} from "@/lib/data"
import { complaintStatusTone, priorityTone, labelize } from "@/lib/ui-maps"

const categories: ComplaintCategory[] = [
  "Electrical",
  "Plumbing",
  "Furniture",
  "Cleaning",
  "Internet",
  "Other",
]

export function StudentComplaints() {
  const { user } = useAuth()
  const me = residents.find((r) => r.id === user?.studentId)
  const [complaints, setComplaints] = useState<Complaint[]>(seedComplaints)
  const [open, setOpen] = useState(false)
  const [category, setCategory] = useState<ComplaintCategory>("Electrical")
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState<Complaint["priority"]>("medium")

  const mine = complaints
    .filter((c) => c.residentId === user?.studentId)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))

  function submit() {
    if (!title.trim() || !me) return
    const newComplaint: Complaint = {
      id: `c-${Date.now()}`,
      residentId: me.id,
      roomId: me.roomId,
      category,
      title: title.trim(),
      description: description.trim() || "No additional details provided.",
      priority,
      status: "open",
      createdAt: new Date().toISOString().slice(0, 10),
      resolvedAt: null,
    }
    setComplaints((prev) => [newComplaint, ...prev])
    setTitle("")
    setDescription("")
    setCategory("Electrical")
    setPriority("medium")
    setOpen(false)
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {mine.length} complaint{mine.length === 1 ? "" : "s"} raised
        </p>
        <Button size="lg" onClick={() => setOpen(true)}>
          <Plus className="size-4" />
          Raise complaint
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {mine.map((c) => (
          <Card key={c.id} className="flex flex-col gap-3 p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="neutral">{c.category}</Badge>
                <Badge tone={priorityTone[c.priority]}>{c.priority}</Badge>
              </div>
              <Badge tone={complaintStatusTone[c.status]}>{labelize(c.status)}</Badge>
            </div>
            <div>
              <h3 className="text-sm font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>
            </div>
            <p className="border-t border-border pt-3 text-xs text-muted-foreground">
              Raised {formatDate(c.createdAt)}
              {c.resolvedAt ? ` · Resolved ${formatDate(c.resolvedAt)}` : ""}
            </p>
          </Card>
        ))}
      </div>

      {mine.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted-foreground">
          You have not raised any complaints yet.
        </p>
      ) : null}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Raise a complaint"
        description="Describe the issue and our team will look into it."
      >
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="cat" className="text-sm font-medium">Category</label>
              <select
                id="cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as ComplaintCategory)}
                className="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="prio" className="text-sm font-medium">Priority</label>
              <select
                id="prio"
                value={priority}
                onChange={(e) => setPriority(e.target.value as Complaint["priority"])}
                className="h-9 rounded-lg border border-input bg-background px-3 text-sm capitalize outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="title" className="text-sm font-medium">Title</label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Fan not working"
              className="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="desc" className="text-sm font-medium">Description</label>
            <textarea
              id="desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Add more details..."
              className="rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={submit} disabled={!title.trim()}>Submit</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
