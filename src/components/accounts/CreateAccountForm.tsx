"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useCreateAccount } from "@/hooks/useAccounts";
import { ApiError } from "@/lib/types";

const schema = z.object({
  initialBalance: z.coerce.number().min(0, "Balance must be 0 or more"),
});

type FormData = z.infer<typeof schema>;

export function CreateAccountForm() {
  const router = useRouter();
  const { mutateAsync, isPending } = useCreateAccount();
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { initialBalance: 0 },
  });

  async function onSubmit(data: FormData) {
    try {
      const account = await mutateAsync(data.initialBalance);
      toast.success("Account created successfully!");
      router.push(`/accounts/${account.id}`);
    } catch (e) {
      toast.error(e instanceof ApiError ? e.detail : "Failed to create account");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-sm">
      <div className="space-y-2">
        <Label htmlFor="initialBalance">Initial balance (USD)</Label>
        <Input id="initialBalance" type="number" step="0.01" min="0" placeholder="0.00" {...register("initialBalance")} />
        {errors.initialBalance && <p className="text-xs text-red-500">{errors.initialBalance.message}</p>}
      </div>
      <div className="flex gap-3">
        <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Creating…" : "Create account"}
        </Button>
      </div>
    </form>
  );
}
