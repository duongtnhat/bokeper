import { Autocomplete, TextField } from "@mui/material";
import { currencyOptions } from "@/lib/currency";

interface CurrencySelectProps {
  error?: boolean;
  helperText?: string;
  id: string;
  onChange: (value: string) => void;
  value: string;
}

export function CurrencySelect({ error, helperText, id, onChange, value }: CurrencySelectProps) {
  const selectedCurrency = currencyOptions.find((currency) => currency.code === value) ?? null;

  return (
    <Autocomplete
      autoHighlight
      id={id}
      isOptionEqualToValue={(option, selected) => option.code === selected.code}
      getOptionLabel={(currency) => `${currency.alpha} - ${currency.name} (${currency.code})`}
      onChange={(_, currency) => onChange(currency?.code ?? "")}
      options={currencyOptions}
      value={selectedCurrency}
      renderInput={(params) => (
        <TextField
          {...params}
          error={error}
          helperText={helperText}
          placeholder="Search currency"
          size="small"
        />
      )}
    />
  );
}
