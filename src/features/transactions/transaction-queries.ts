import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createTransaction, listTransactions } from "@/features/transactions/transaction-api";

export function useTransactions() {
  return useQuery({
    queryKey: ["transactions"],
    queryFn: listTransactions,
  });
}

export function useCreateTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTransaction,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["transactions"] });
      void queryClient.invalidateQueries({ queryKey: ["accounts"] });
    },
  });
}
