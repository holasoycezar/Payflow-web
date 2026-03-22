import Link from "next/link";
import { TransactionResponse } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";
import { formatCurrency, formatDate, shortId } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface Props {
  transactions: TransactionResponse[];
  page: number;
  totalPages: number;
  onPageChange: (p: number) => void;
}

export function TransactionTable({ transactions, page, totalPages, onPageChange }: Props) {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-lg font-medium">No transactions yet</p>
        <p className="text-sm mt-1">Transactions will appear here once you make a transfer.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-gray-500">
              <th className="pb-3 pr-4 font-medium">Date</th>
              <th className="pb-3 pr-4 font-medium">Description</th>
              <th className="pb-3 pr-4 font-medium">From → To</th>
              <th className="pb-3 pr-4 font-medium text-right">Amount</th>
              <th className="pb-3 pr-4 font-medium">Status</th>
              <th className="pb-3 font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-gray-50">
                <td className="py-3 pr-4 text-gray-500 whitespace-nowrap">{formatDate(tx.createdAt)}</td>
                <td className="py-3 pr-4 text-gray-700">{tx.description ?? "—"}</td>
                <td className="py-3 pr-4 font-mono text-xs text-gray-500">
                  {shortId(tx.sourceAccountId)} → {shortId(tx.destinationAccountId)}
                </td>
                <td className="py-3 pr-4 text-right font-semibold text-gray-900">{formatCurrency(tx.amount)}</td>
                <td className="py-3 pr-4"><StatusBadge status={tx.status} /></td>
                <td className="py-3">
                  <Link href={`/transactions/${tx.id}`} className="text-blue-600 hover:underline flex items-center gap-1">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 pt-4 border-t">
          <span className="text-sm text-gray-500">Page {page + 1} of {totalPages}</span>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => onPageChange(page - 1)} disabled={page === 0}>Previous</Button>
            <Button size="sm" variant="outline" onClick={() => onPageChange(page + 1)} disabled={page >= totalPages - 1}>Next</Button>
          </div>
        </div>
      )}
    </div>
  );
}
