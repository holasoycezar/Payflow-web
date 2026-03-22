"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAccounts } from "@/hooks/useAccounts";
import { useTransfer } from "@/hooks/useTransactions";
import { generateIdempotencyKey, formatCurrency } from "@/lib/utils";
import { ApiError } from "@/lib/types";

const schema = z.object({
  sourceAccountId: z.string().uuid("Select a source account"),
  destinationAccountId: z.string().uuid("Invalid destination account ID"),
  amount: z.coerce.number().positive("Amount must be greater than 0"),
  description: z.string().max(255).optional(),
});

type FormData = z.infer<typeof schema>;

export function TransferForm({ defaultSourceId }: { defaultSourceId?: string }) {
  const router = useRouter();
  const { data: accounts } = useAccounts();
  const { mutateAsync, isPending } = useTransfer();
  const idempotencyKey = useMemo(() => generateIdempotencyKey(), []);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { sourceAccountId: defaultSourceId ?? "" },
  });

  const sourceId = watch("sourceAccountId");
  const sourceAccount = accounts?.find((a) => a.id === sourceId);

  async function onSubmit(data: FormData) {
    if (data.sourceAccountId === data.destinationAccountId) {
      toast.error("Source and destination accounts must be different");
      return;
    }
    try {
      const tx = await mutateAsync({
        sourceAccountId: data.sourceAccountId,
        destinationAccountId: data.destinationAccountId,
        amount: String(data.amount),
        description: data.description || undefined,
        idempotencyKey,
      });
      toast.success(`Transfer of ${formatCurrency(tx.amount)} completed!`);
      router.push(`/transactions/${tx.id}`);
    } catch (e) {
      if (e instanceof ApiError && e.status === 422) {
        toast.error(`Insufficient funds: ${e.detail}`);
      } else {
        toast.error(e instanceof ApiError ? e.detail : "Transfer failed");
      }
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 max-w-sm">
      <div className="space-y-2">
        <Label>From account</Label>
        <Select
          defaultValue={defaultSourceId}
          onValueChange={(v) => setValue("sourceAccountId", v)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select source account" />
          </SelectTrigger>
          <SelectContent>
            {accounts?.map((a) => (
              <SelectItem key={a.id} value={a.id}>
                {a.accountNumber} — {formatCurrency(a.balance)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {sourceAccount && (
          <p className="text-xs text-gray-500">Available: {formatCurrency(sourceAccount.balance)}</p>
        )}
        {errors.sourceAccountId && <p className="text-xs text-red-500">{errors.sourceAccountId.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="destinationAccountId">Destination account ID</Label>
        <Input
          id="destinationAccountId"
          placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
          {...register("destinationAccountId")}
        />
        {errors.destinationAccountId && <p className="text-xs text-red-500">{errors.destinationAccountId.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="amount">Amount (USD)</Label>
        <Input id="amount" type="number" step="0.01" min="0.01" placeholder="0.00" {...register("amount")} />
        {errors.amount && <p className="text-xs text-red-500">{errors.amount.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description <span className="text-gray-400">(optional)</span></Label>
        <Input id="description" placeholder="e.g. Rent payment" {...register("description")} />
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Sending…" : "Send money"}
        </Button>
      </div>
    </form>
  );
}
