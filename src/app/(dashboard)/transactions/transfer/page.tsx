"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { TransferForm } from "@/components/transactions/TransferForm";

function TransferPageInner() {
  const params = useSearchParams();
  const from = params.get("from") ?? undefined;
  return (
    <div>
      <TopBar title="New Transfer" />
      <div className="p-8">
        <p className="text-gray-500 mb-6 text-sm">Transfer funds between accounts instantly.</p>
        <div className="bg-white rounded-xl border p-6">
          <TransferForm defaultSourceId={from} />
        </div>
      </div>
    </div>
  );
}

export default function TransferPage() {
  return (
    <Suspense>
      <TransferPageInner />
    </Suspense>
  );
}
