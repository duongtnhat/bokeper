import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCreateAccount } from "@/features/accounts/account-queries";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingState } from "@/components/shared/loading-state";
import { useAccountTypes } from "@/features/reference-data/account-type-queries";
import { currencyOptions } from "@/lib/currency";

const accountSchema = z.object({
  name: z.string().min(1, "Nhập tên account"),
  description: z.string().optional(),
  accountTypeId: z.string().min(1, "Chọn account type"),
  currency: z.string().regex(/^\d{3}$/, "Currency phải là ISO 4217 numeric, ví dụ 704"),
  amount: z.string().min(1, "Nhập amount").refine((value) => {
    const number = Number(value);
    return Number.isSafeInteger(number) && number >= 0;
  }, "Amount phải là số nguyên không âm"),
  tag: z.string().optional(),
});

type AccountFormValues = z.infer<typeof accountSchema>;

export function AccountFormPage() {
  const navigate = useNavigate();
  const createAccount = useCreateAccount();
  const accountTypes = useAccountTypes();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<AccountFormValues>({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      name: "",
      description: "",
      accountTypeId: "",
      currency: "704",
      amount: "0",
      tag: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await createAccount.mutateAsync({
        name: values.name,
        description: values.description || undefined,
        accountTypeId: values.accountTypeId,
        currency: values.currency,
        amount: Number(values.amount),
        tag: values.tag
          ? values.tag.split(",").map((tag: string) => tag.trim()).filter(Boolean)
          : [],
      });
      navigate("/app/accounts");
    } catch (error) {
      setError("root", {
        message: error instanceof Error ? error.message : "Không thể tạo account",
      });
    }
  });

  if (accountTypes.isLoading) return <LoadingState />;
  if (accountTypes.error) {
    return (
      <ErrorState
        message={accountTypes.error instanceof Error ? accountTypes.error.message : "Không thể tải account types"}
      />
    );
  }

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <Button variant="ghost" asChild>
        <Link to="/app/accounts">
          <ArrowLeft className="h-4 w-4" />
          Accounts
        </Link>
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>New account</CardTitle>
          <CardDescription>Tạo tài khoản tiền của bạn.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-5" onSubmit={onSubmit}>
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" {...register("name")} />
              {errors.name ? <p className="text-sm text-destructive">{errors.name.message}</p> : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" {...register("description")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="accountTypeId">Account type</Label>
              <select
                id="accountTypeId"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                {...register("accountTypeId")}
              >
                <option value="">Chọn account type</option>
                {accountTypes.data?.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name} ({type.code})
                  </option>
                ))}
              </select>
              {errors.accountTypeId ? <p className="text-sm text-destructive">{errors.accountTypeId.message}</p> : null}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="currency">Currency</Label>
                <select
                  id="currency"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  {...register("currency")}
                >
                  {currencyOptions.map((currency) => (
                    <option key={currency.code} value={currency.code}>
                      {currency.alpha} - {currency.name} ({currency.code})
                    </option>
                  ))}
                </select>
                {errors.currency ? <p className="text-sm text-destructive">{errors.currency.message}</p> : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Opening amount</Label>
                <Input id="amount" type="number" inputMode="numeric" {...register("amount")} />
                {errors.amount ? <p className="text-sm text-destructive">{errors.amount.message}</p> : null}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tag">Tags</Label>
              <Input id="tag" placeholder="cash, personal" {...register("tag")} />
            </div>

            {errors.root ? (
              <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {errors.root.message}
              </p>
            ) : null}

            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" asChild>
                <Link to="/app/accounts">Cancel</Link>
              </Button>
              <Button type="submit" disabled={isSubmitting || createAccount.isPending}>
                {isSubmitting || createAccount.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Create account
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
