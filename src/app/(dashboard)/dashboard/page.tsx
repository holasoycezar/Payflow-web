"use client";
import Link from "next/link";
import { TopBar } from "@/components/layout/TopBar";
import { AccountCard } from "@/components/accounts/AccountCard";
import { TransactionTable } from "@/components/transactions/TransactionTable";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useAccounts } from "@/hooks/useAccounts";
import { useTransactions } from "@/hooks/useTransactions";
import { Plus, ArrowUpRight } from "lucide-react";

export default function DashboardPage() {
  const { data: accounts, isLoading: loadingAccounts } = useAccounts();
  const { data: txPage, isLoading: loadingTx } = useTransactions({ size: 5 });

  return (
    <div>
      <TopBar title="Dashboard" />
      <div className="p-8 space-y-8">
        {/* ACCOUNTS */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Your accounts</h2>
            <Button asChild size="sm" variant="outline">
              <Link href="/accounts/new"><Plus className="w-3.5 h-3.5 mr-1.5" />New account</Link>
            </Button>
          </div>
          {loadingAccounts ? (
            <div className="grid md:grid-cols-3 gap-4">
              {[1,2,3].map(i => <Skeleton key={i} className="h-40 rounded-lg" />)}
            </div>
          ) : accounts?.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border">
              <p className="text-gray-500 mb-4">No accounts yet</p>
              <Button asChild><Link href="/accounts/new">Create your first account</Link></Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-4">
              {accounts?.map(a => <AccountCard key={a.id} account={a} />)}
            </div>
          )}
        </section>

        {/* RECENT TRANSACTIONS */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Recent transactions</h2>
            <div className="flex gap-2">
              <Button asChild size="sm" variant="outline">
                <Link href="/transactions"><ArrowUpRight className="w-3.5 h-3.5 mr-1.5" />View all</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/transactions/transfer">New transfer</Link>
              </Button>
            </div>
          </div>
          <div className="bg-white rounded-xl border p-6">
            {loadingTx ? (
              <div className="space-y-3">
                {[1,2,3].map(i => <Skeleton key={i} className="h-10 rounded" />)}
              </div>
            ) : (
              <TransactionTable
                transactions={txPage?.content ?? []}
                page={0}
                totalPages={1}
                onPageChange={() => {}}
              />
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
