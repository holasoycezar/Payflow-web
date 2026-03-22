"use client";
import { useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { TransactionTable } from "@/components/transactions/TransactionTable";
import { Skeleton } from "@/components/ui/skeleton";
import { useStatement } from "@/hooks/useTransactions";

export default function StatementPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const [page, setPage] = useState(0);
  const { data, isLoading } = useStatement(id, page);

  return (
    <div>
      <TopBar title="Account Statement" />
      <div className="p-8">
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
