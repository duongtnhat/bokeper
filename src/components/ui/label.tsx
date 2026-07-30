import { FormLabel } from "@mui/material";
import type { FormLabelProps } from "@mui/material/FormLabel";

export function Label({
  className,
  ...props
}: FormLabelProps) {
  return <FormLabel className={className} {...props} />;
}
