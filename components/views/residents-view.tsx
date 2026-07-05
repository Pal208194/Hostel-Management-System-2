"use client"

import { useMemo, useState } from "react"
import { Plus } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { SearchInput, FilterChips } from "@/components/shared/toolbar"
import {
  formatDate,
  residents,
  roomNumber,
  type Resident,
  type ResidentStatus,
} from "@/lib/data"
import { residentStatusTone, labelize } from "@/lib/ui-maps"

type Filter = "all" | ResidentStatus

const filterOptions: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "pending", label: "Pending" },
  { key: "checked-out", label: "Checked out" },
]

export function ResidentsView() {
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<Filter>("all")
  const [selected, setSelected] = useState<Resident | null>(null)

  const filtered = useMemo(() => {
    return residents.filter((r) => {
      const matchesFilter = filter === "all" || r.status === filter
      const q = query.toLowerCase()
      const matchesQuery =
        r.name.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.course.toLowerCase().includes(q)
      return matchesFilter && matchesQuery
    })
  }, [query, filter])

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search name, email or course..."
          className="sm:max-w-xs"
        />
        <Button size="lg">
          <Plus className="size-4" />
          Add resident
        </Button>
      </div>

      <FilterChips options={filterOptions} value={filter} onChange={setFilter} />

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Resident</TableHead>
              <TableHead>Course</TableHead>
              <TableHead>Room</TableHead>
              <TableHead>Check-in</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((r) => (
              <TableRow key={r.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="flex size-8 items-center justify-center rounded-full bg-secondary text-xs font-semibold">
                      {r.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                    </div>
                    <div>
                      <p className="font-medium">{r.name}</p>
                      <p className="text-xs text-muted-foreground">{r.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {r.course} · Yr {r.year}
                </TableCell>
                <TableCell className="font-mono">{roomNumber(r.roomId)}</TableCell>
                <TableCell className="text-muted-foreground">{formatDate(r.checkIn)}</TableCell>
                <TableCell>
                  <Badge tone={residentStatusTone[r.status]}>{labelize(r.status)}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" onClick={() => setSelected(r)}>
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {filtered.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted-foreground">
            No residents match your filters.
          </p>
        ) : null}
      </Card>

      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.name ?? "Resident"}
        description={selected ? `${selected.course} · Year ${selected.year}` : undefined}
      >
        {selected ? (
          <dl className="flex flex-col divide-y divide-border text-sm">
            <Detail label="Email" value={selected.email} />
            <Detail label="Phone" value={selected.phone} />
            <Detail label="Gender" value={selected.gender} />
            <Detail label="Room" value={roomNumber(selected.roomId)} />
            <Detail label="Guardian" value={`${selected.guardian} (${selected.guardianPhone})`} />
            <Detail label="Check-in" value={formatDate(selected.checkIn)} />
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-muted-foreground">Status</dt>
              <dd>
                <Badge tone={residentStatusTone[selected.status]}>
                  {labelize(selected.status)}
                </Badge>
              </dd>
            </div>
          </dl>
        ) : null}
      </Modal>
    </div>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  )
}
