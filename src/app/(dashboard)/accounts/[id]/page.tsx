"use client";
import Link from "next/link";
import { TopBar } from "@/components/layout/TopBar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAccount, useBalance } from "@/hooks/useAccounts";
import { formatCurrency, formatDate } from "@/lib/utils";
import { FileText, ArrowUpRight } from "lucide-react";

export default function AccountDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const { data: account, isLoading: loadingAccount } = useAccount(id);
  const { data: balance, isLoading: loadingBalance } = useBalance(id);

  if (loadingAccount) {
    return <div><TopBar title="Account" /><div className="p-8"><Skeleton className="h-40 w-96 rounded-xl" /></div></div>;
  }

  if (!account) {
    return <div><TopBar title="Account" /><div className="p-8 text-gray-500">Account not found.</div></div>;
  }

  return (
    <div>
      <TopBar title={`Account ${account.accountNumber}`} />
      <div className="p-8 space-y-6">
        <Card className="max-w-md">
          <CardContent className="p-6 space-y-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">Account number</p>
              <p className="font-mono font-semibold">{account.accountNumber}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Current balance</p>
              {loadingBalance ? (
                <Skeleton className="h-8 w-32" />
              ) : (
                <p className="text-3xl font-bold text-gray-900">{formatCurrency(balance?.balance ?? account.balance)}</p>
              )}
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Created</p>
              <p className="text-sm">{formatDate(account.createdAt)}</p>
            </div>
            <div className="flex gap-3 pt-2">
              <Button asChild variant="outline" className="flex-1">
                <Link href={`/accounts/${id}/statement`}><FileText className="w-4 h-4 mr-2" />Statement</Link>
              </Button>
              <Button asChild className="flex-1">
                <Link href={`/transactions/transfer?from=${id}`}><ArrowUpRight className="w-4 h-4 mr-2" />Transfer</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
