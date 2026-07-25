import { useQuery } from "@tanstack/react-query";
import { listAccountTypes } from "@/features/reference-data/account-type-api";

export function useAccountTypes() {
  return useQuery({
    queryKey: ["accountTypes"],
    queryFn: listAccountTypes,
  });
}
