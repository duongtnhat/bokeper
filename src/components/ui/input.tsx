import { TextField } from "@mui/material";
import type { TextFieldProps } from "@mui/material/TextField";
import type { HTMLInputTypeAttribute } from "react";
import { forwardRef } from "react";

export type InputProps = Omit<TextFieldProps, "variant" | "size"> & {
  type?: HTMLInputTypeAttribute;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, type, ...props },
  ref,
) {
  return (
    <TextField
      className={className}
      fullWidth
      inputRef={ref}
      size="small"
      type={type}
      variant="outlined"
      {...props}
    />
  );
});
