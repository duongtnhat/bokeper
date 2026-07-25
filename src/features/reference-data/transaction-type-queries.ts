import { useQuery } from "@tanstack/react-query";
import { listTransactionTypes } from "@/features/reference-data/transaction-type-api";

export function useTransactionTypes() {
  return useQuery({
    queryKey: ["transactionTypes"],
    queryFn: listTransactionTypes,
  });
}
