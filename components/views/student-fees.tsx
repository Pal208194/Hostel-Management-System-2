"use client"

import { useState } from "react"
import { Wallet, CheckCircle2 } from "lucide-react"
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
import { useAuth } from "@/components/providers/auth-provider"
import { fees as seedFees, formatCurrency, formatDate, type FeeRecord } from "@/lib/data"
import { paymentStatusTone } from "@/lib/ui-maps"

export function StudentFees() {
  const { user } = useAuth()
  const [fees, setFees] = useState<FeeRecord[]>(seedFees)
  const mine = fees.filter((f) => f.residentId === user?.studentId)

  const outstanding = mine.filter((f) => f.status !== "paid").reduce((s, f) => s + f.amount, 0)
  const paid = mine.filter((f) => f.status === "paid").reduce((s, f) => s + f.amount, 0)

  function pay(id: string) {
    setFees((prev) =>
      prev.map((f) =>
        f.id === id
          ? { ...f, status: "paid", paidDate: new Date().toISOString().slice(0, 10), method: "UPI" }
          : f,
      ),
    )
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <StatCard label="Outstanding" value={formatCurrency(outstanding)} icon={Wallet} accent="text-warning" />
        <StatCard label="Paid to date" value={formatCurrency(paid)} icon={CheckCircle2} />
      </div>

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Period</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Due date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mine.map((f) => (
              <TableRow key={f.id}>
                <TableCell className="font-medium">{f.period}</TableCell>
                <TableCell className="font-mono">{formatCurrency(f.amount)}</TableCell>
                <TableCell className="text-muted-foreground">{formatDate(f.dueDate)}</TableCell>
                <TableCell>
                  <Badge tone={paymentStatusTone[f.status]}>{f.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  {f.status !== "paid" ? (
                    <Button size="sm" onClick={() => pay(f.id)}>
                      Pay now
                    </Button>
                  ) : (
                    <span className="text-xs text-muted-foreground">
                      Paid {formatDate(f.paidDate)}
                    </span>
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
