"use client"

import { useMemo, useState } from "react"
import { Wallet, CircleAlert, Clock } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { StatCard } from "@/components/shared/stat-card"
import { SearchInput, FilterChips } from "@/components/shared/toolbar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  fees as seedFees,
  formatCurrency,
  formatDate,
  residentName,
  type FeeRecord,
  type PaymentStatus,
} from "@/lib/data"
import { paymentStatusTone } from "@/lib/ui-maps"

type Filter = "all" | PaymentStatus

const filterOptions: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "paid", label: "Paid" },
  { key: "pending", label: "Pending" },
  { key: "overdue", label: "Overdue" },
]

export function FeesView() {
  const [fees, setFees] = useState<FeeRecord[]>(seedFees)
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<Filter>("all")

  const collected = fees.filter((f) => f.status === "paid").reduce((s, f) => s + f.amount, 0)
  const pending = fees.filter((f) => f.status === "pending").reduce((s, f) => s + f.amount, 0)
  const overdue = fees.filter((f) => f.status === "overdue").reduce((s, f) => s + f.amount, 0)

  const filtered = useMemo(() => {
    return fees.filter((f) => {
      const matchesFilter = filter === "all" || f.status === filter
      const matchesQuery = residentName(f.residentId)
        .toLowerCase()
        .includes(query.toLowerCase())
      return matchesFilter && matchesQuery
    })
  }, [fees, filter, query])

  function markPaid(id: string) {
    setFees((prev) =>
      prev.map((f) =>
        f.id === id
          ? {
              ...f,
              status: "paid",
              paidDate: new Date().toISOString().slice(0, 10),
              method: "UPI",
            }
          : f,
      ),
    )
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Collected" value={formatCurrency(collected)} icon={Wallet} />
        <StatCard label="Pending" value={formatCurrency(pending)} icon={Clock} accent="text-warning" />
        <StatCard label="Overdue" value={formatCurrency(overdue)} icon={CircleAlert} accent="text-destructive" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search resident..."
          className="sm:max-w-xs"
        />
        <FilterChips options={filterOptions} value={filter} onChange={setFilter} />
      </div>

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Resident</TableHead>
              <TableHead>Period</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Due date</TableHead>
              <TableHead>Method</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((f) => (
              <TableRow key={f.id}>
                <TableCell className="font-medium">{residentName(f.residentId)}</TableCell>
                <TableCell className="text-muted-foreground">{f.period}</TableCell>
                <TableCell className="font-mono">{formatCurrency(f.amount)}</TableCell>
                <TableCell className="text-muted-foreground">{formatDate(f.dueDate)}</TableCell>
                <TableCell className="text-muted-foreground">{f.method ?? "—"}</TableCell>
                <TableCell>
                  <Badge tone={paymentStatusTone[f.status]}>{f.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  {f.status !== "paid" ? (
                    <Button size="sm" onClick={() => markPaid(f.id)}>
                      Mark paid
                    </Button>
                  ) : (
                    <span className="text-xs text-muted-foreground">
                      {formatDate(f.paidDate)}
                    </span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {filtered.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted-foreground">
            No fee records match your filters.
          </p>
        ) : null}
      </Card>
    </div>
  )
}
