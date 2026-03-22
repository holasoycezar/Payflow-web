"use client";
import Link from "next/link";
import { TopBar } from "@/components/layout/TopBar";
import { AccountCard } from "@/components/accounts/AccountCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useAccounts } from "@/hooks/useAccounts";
import { Plus } from "lucide-react";

export default function AccountsPage() {
  const { data: accounts, isLoading } = useAccounts();

  return (
    <div>
      <TopBar title="Accounts" />
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-500 text-sm">{accounts?.length ?? 0} account(s)</p>
          <Button asChild>
            <Link href="/accounts/new"><Plus className="w-4 h-4 mr-2" />New account</Link>
          </Button>
        </div>
        {isLoading ? (
          <div className="grid md:grid-cols-3 gap-4">
            {[1,2,3].map(i => <Skeleton key={i} className="h-40 rounded-lg" />)}
          </div>
        ) : accounts?.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border">
            <p className="text-gray-500 mb-4">No accounts yet</p>
            <Button asChild><Link href="/accounts/new">Create your first account</Link></Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-4">
            {accounts?.map(a => <AccountCard key={a.id} account={a} />)}
          </div>
        )}
      </div>
    </div>
  );
}
