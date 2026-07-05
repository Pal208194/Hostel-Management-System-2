"use client"

import { useState } from "react"
import { DoorOpen, LogIn } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { StatCard } from "@/components/shared/stat-card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  visitors as seedVisitors,
  formatDateTime,
  residentName,
  type Visitor,
} from "@/lib/data"

export function VisitorsView() {
  const [visitors, setVisitors] = useState<Visitor[]>(seedVisitors)

  const inside = visitors.filter((v) => !v.checkOut).length

  function checkOut(id: string) {
    setVisitors((prev) =>
      prev.map((v) =>
        v.id === id ? { ...v, checkOut: new Date().toISOString().slice(0, 16) } : v,
      ),
    )
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <StatCard label="Visitors inside" value={inside} icon={DoorOpen} accent="text-chart-4" />
        <StatCard label="Total logs today" value={visitors.length} icon={LogIn} />
      </div>

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Visitor</TableHead>
              <TableHead>Visiting</TableHead>
              <TableHead>Relation</TableHead>
              <TableHead>Purpose</TableHead>
              <TableHead>Check-in</TableHead>
              <TableHead>Check-out</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visitors.map((v) => (
              <TableRow key={v.id}>
                <TableCell className="font-medium">{v.name}</TableCell>
                <TableCell>{residentName(v.visitingResidentId)}</TableCell>
                <TableCell className="text-muted-foreground">{v.relation}</TableCell>
                <TableCell className="text-muted-foreground">{v.purpose}</TableCell>
                <TableCell className="font-mono text-xs">{formatDateTime(v.checkIn)}</TableCell>
                <TableCell>
                  {v.checkOut ? (
                    <span className="font-mono text-xs text-muted-foreground">
                      {formatDateTime(v.checkOut)}
                    </span>
                  ) : (
                    <Badge tone="info">Inside</Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  {!v.checkOut ? (
                    <Button size="sm" variant="outline" onClick={() => checkOut(v.id)}>
                      Check out
                    </Button>
                  ) : (
                    <span className="text-xs text-muted-foreground">Done</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
