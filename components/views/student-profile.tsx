"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/components/providers/auth-provider"
import { formatCurrency, formatDate, residents, rooms } from "@/lib/data"
import { residentStatusTone, roomStatusTone, labelize } from "@/lib/ui-maps"

export function StudentProfile() {
  const { user } = useAuth()
  const me = residents.find((r) => r.id === user?.studentId)
  const myRoom = rooms.find((r) => r.id === me?.roomId)

  if (!me) return null

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Personal details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-full bg-secondary text-base font-semibold">
              {me.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
            </div>
            <div>
              <p className="font-semibold">{me.name}</p>
              <Badge tone={residentStatusTone[me.status]}>{labelize(me.status)}</Badge>
            </div>
          </div>
          <dl className="flex flex-col divide-y divide-border text-sm">
            <Row label="Email" value={me.email} />
            <Row label="Phone" value={me.phone} />
            <Row label="Gender" value={me.gender} />
            <Row label="Course" value={`${me.course} · Year ${me.year}`} />
            <Row label="Guardian" value={me.guardian} />
            <Row label="Guardian phone" value={me.guardianPhone} />
            <Row label="Check-in date" value={formatDate(me.checkIn)} />
          </dl>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Room details</CardTitle>
        </CardHeader>
        <CardContent>
          {myRoom ? (
            <dl className="flex flex-col divide-y divide-border text-sm">
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-muted-foreground">Room number</dt>
                <dd className="font-mono font-medium">{myRoom.number}</dd>
              </div>
              <Row label="Type" value={myRoom.type} />
              <Row label="Block" value={`Block ${myRoom.block}`} />
              <Row label="Floor" value={String(myRoom.floor)} />
              <Row label="Capacity" value={`${myRoom.occupied}/${myRoom.capacity} occupied`} />
              <Row label="Monthly rent" value={formatCurrency(myRoom.monthlyRent)} />
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-muted-foreground">Status</dt>
                <dd>
                  <Badge tone={roomStatusTone[myRoom.status]}>{myRoom.status}</Badge>
                </dd>
              </div>
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">
              You have not been allocated a room yet.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  )
}
