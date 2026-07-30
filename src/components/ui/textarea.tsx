import { TextField } from "@mui/material";
import type { TextFieldProps } from "@mui/material/TextField";
import { forwardRef } from "react";

export type TextareaProps = Omit<TextFieldProps, "multiline" | "variant">;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, minRows = 4, ...props },
  ref,
) {
  return (
    <TextField
      className={className}
      fullWidth
      inputRef={ref}
      minRows={minRows}
      multiline
      size="small"
      variant="outlined"
      {...props}
    />
  );
});
