"use client"

import { useMemo, useState } from "react"
import { BedDouble, Plus, UserPlus } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"
import { ProgressBar } from "@/components/shared/bars"
import { SearchInput, FilterChips } from "@/components/shared/toolbar"
import {
  formatCurrency,
  residents as seedResidents,
  rooms as seedRooms,
  type Room,
  type RoomStatus,
} from "@/lib/data"
import { roomStatusTone } from "@/lib/ui-maps"

type Filter = "all" | RoomStatus

const filterOptions: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "available", label: "Available" },
  { key: "partial", label: "Partial" },
  { key: "full", label: "Full" },
  { key: "maintenance", label: "Maintenance" },
]

function deriveStatus(room: Room): RoomStatus {
  if (room.status === "maintenance") return "maintenance"
  if (room.occupied === 0) return "available"
  if (room.occupied >= room.capacity) return "full"
  return "partial"
}

export function RoomsView() {
  const [rooms, setRooms] = useState<Room[]>(seedRooms)
  const [assigned, setAssigned] = useState<string[]>(
    seedResidents.filter((r) => r.roomId).map((r) => r.id),
  )
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<Filter>("all")
  const [allocRoom, setAllocRoom] = useState<Room | null>(null)
  const [pickResident, setPickResident] = useState("")

  const unassigned = seedResidents.filter(
    (r) => !assigned.includes(r.id) && r.status !== "checked-out",
  )

  const filtered = useMemo(() => {
    return rooms.filter((r) => {
      const status = deriveStatus(r)
      const matchesFilter = filter === "all" || status === filter
      const matchesQuery =
        r.number.toLowerCase().includes(query.toLowerCase()) ||
        r.type.toLowerCase().includes(query.toLowerCase())
      return matchesFilter && matchesQuery
    })
  }, [rooms, filter, query])

  function allocate() {
    if (!allocRoom || !pickResident) return
    setRooms((prev) =>
      prev.map((r) =>
        r.id === allocRoom.id
          ? { ...r, occupied: Math.min(r.capacity, r.occupied + 1) }
          : r,
      ),
    )
    setAssigned((prev) => [...prev, pickResident])
    setAllocRoom(null)
    setPickResident("")
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search room number or type..."
          className="sm:max-w-xs"
        />
        <Button size="lg">
          <Plus className="size-4" />
          Add room
        </Button>
      </div>

      <FilterChips options={filterOptions} value={filter} onChange={setFilter} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((room) => {
          const status = deriveStatus(room)
          const free = room.capacity - room.occupied
          const canAllocate = status !== "maintenance" && free > 0
          return (
            <Card key={room.id} className="flex flex-col gap-4 p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary">
                    <BedDouble className="size-5" />
                  </div>
                  <div>
                    <p className="text-base font-semibold tracking-tight">{room.number}</p>
                    <p className="text-xs text-muted-foreground">
                      {room.type} · Floor {room.floor}
                    </p>
                  </div>
                </div>
                <Badge tone={roomStatusTone[status]}>{status}</Badge>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Occupancy</span>
                  <span className="font-mono">
                    {room.occupied}/{room.capacity}
                  </span>
                </div>
                <ProgressBar value={(room.occupied / room.capacity) * 100} />
              </div>

              <div className="flex items-center justify-between border-t border-border pt-3">
                <span className="font-mono text-sm font-medium">
                  {formatCurrency(room.monthlyRent)}
                  <span className="text-xs font-normal text-muted-foreground">/mo</span>
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!canAllocate}
                  onClick={() => setAllocRoom(room)}
                >
                  <UserPlus className="size-3.5" />
                  {free > 0 ? `Allocate (${free})` : "Full"}
                </Button>
              </div>
            </Card>
          )
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted-foreground">No rooms match your filters.</p>
      ) : null}

      <Modal
        open={allocRoom !== null}
        onClose={() => {
          setAllocRoom(null)
          setPickResident("")
        }}
        title={`Allocate ${allocRoom?.number ?? ""}`}
        description="Assign an unassigned resident to this room."
      >
        <div className="flex flex-col gap-4">
          {unassigned.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              All residents are currently assigned to a room.
            </p>
          ) : (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="resident" className="text-sm font-medium">
                Resident
              </label>
              <select
                id="resident"
                value={pickResident}
                onChange={(e) => setPickResident(e.target.value)}
                className="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
              >
                <option value="">Select a resident</option>
                {unassigned.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} · {r.course}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setAllocRoom(null)
                setPickResident("")
              }}
            >
              Cancel
            </Button>
            <Button onClick={allocate} disabled={!pickResident}>
              Confirm allocation
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
