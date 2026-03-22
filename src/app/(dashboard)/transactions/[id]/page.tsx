"use client";
import Link from "next/link";
import { TopBar } from "@/components/layout/TopBar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { StatusBadge } from "@/components/transactions/StatusBadge";
import { useTransaction } from "@/hooks/useTransactions";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function TransactionDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const { data: tx, isLoading } = useTransaction(id);

  if (isLoading) {
    return <div><TopBar title="Transaction" /><div className="p-8"><Skeleton className="h-64 w-full max-w-md rounded-xl" /></div></div>;
  }

  if (!tx) {
    return <div><TopBar title="Transaction" /><div className="p-8 text-gray-500">Transaction not found.</div></div>;
  }

  return (
    <div>
      <TopBar title="Transaction Details" />
      <div className="p-8">
        <Card className="max-w-md">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-3xl font-bold text-gray-900">{formatCurrency(tx.amount)}</p>
              <StatusBadge status={tx.status} />
            </div>

            <div className="space-y-3 pt-2 border-t">
              {[
                { label: "Transaction ID", value: tx.id, mono: true },
                { label: "From account", value: tx.sourceAccountId, mono: true },
                { label: "To account", value: tx.destinationAccountId, mono: true },
                { label: "Description", value: tx.description ?? "—" },
                { label: "Created", value: formatDate(tx.createdAt) },
                { label: "Processed", value: tx.processedAt ? formatDate(tx.processedAt) : "—" },
              ].map(({ label, value, mono }) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-gray-500">{label}</span>
                  <span className={mono ? "font-mono text-xs" : "font-medium"}>{value}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex gap-3">
              <Button asChild variant="outline">
                <Link href="/transactions">Back to transactions</Link>
              </Button>
              <Button asChild>
                <Link href="/transactions/transfer">New transfer</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
