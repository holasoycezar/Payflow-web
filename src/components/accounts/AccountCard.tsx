import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wallet, ArrowUpRight, FileText } from "lucide-react";
import { AccountResponse } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";

export function AccountCard({ account }: { account: AccountResponse }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
            <Wallet className="w-5 h-5 text-blue-600" />
          </div>
          <span className="text-xs text-gray-400 font-mono">{account.accountNumber}</span>
        </div>
        <p className="text-2xl font-bold text-gray-900 mb-1">{formatCurrency(account.balance)}</p>
        <p className="text-xs text-gray-400 mb-4">Created {formatDate(account.createdAt)}</p>
        <div className="flex gap-2">
          <Button asChild size="sm" variant="outline" className="flex-1">
            <Link href={`/accounts/${account.id}/statement`}>
              <FileText className="w-3.5 h-3.5 mr-1.5" />
              Statement
            </Link>
          </Button>
          <Button asChild size="sm" className="flex-1">
            <Link href={`/transactions/transfer?from=${account.id}`}>
              <ArrowUpRight className="w-3.5 h-3.5 mr-1.5" />
              Transfer
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
