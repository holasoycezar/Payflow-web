"use client";
import { useState } from "react";
import Link from "next/link";
import { TopBar } from "@/components/layout/TopBar";
import { TransactionTable } from "@/components/transactions/TransactionTable";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTransactions } from "@/hooks/useTransactions";

export default function TransactionsPage() {
  const [page, setPage] = useState(0);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const { data, isLoading } = useTransactions({
    page,
    size: 10,
    from: from ? new Date(from).toISOString() : undefined,
    to: to ? new Date(to).toISOString() : undefined,
  });

  return (
    <div>
      <TopBar title="Transactions" />
      <div className="p-8 space-y-6">
        {/* FILTERS */}
        <div className="bg-white rounded-xl border p-4 flex flex-wrap gap-4 items-end">
          <div className="space-y-1">
            <Label className="text-xs text-gray-500">From date</Label>
            <Input type="date" value={from} onChange={e => { setFrom(e.target.value); setPage(0); }} className="w-44" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-gray-500">To date</Label>
            <Input type="date" value={to} onChange={e => { setTo(e.target.value); setPage(0); }} className="w-44" />
          </div>
          {(from || to) && (
            <Button variant="ghost" size="sm" onClick={() => { setFrom(""); setTo(""); setPage(0); }}>
              Clear filters
            </Button>
          )}
          <div className="ml-auto">
            <Button asChild>
              <Link href="/transactions/transfer">New transfer</Link>
            </Button>
          </div>
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-xl border p-6">
          {isLoading ? (
            <div className="space-y-3">{[1,2,3,4,5].map(i => <Skeleton key={i} className="h-10 rounded" />)}</div>
          ) : (
            <TransactionTable
              transactions={data?.content ?? []}
              page={page}
              totalPages={data?.totalPages ?? 1}
              onPageChange={setPage}
            />
          )}
        </div>
      </div>
    </div>
  );
}
