import { Button as MuiButton } from "@mui/material";
import type { ButtonProps as MuiButtonProps } from "@mui/material/Button";
import type { ElementType, ReactElement, ReactNode } from "react";
import { isValidElement } from "react";

type ButtonVariant = "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
type ButtonSize = "default" | "sm" | "lg" | "icon";

export interface ButtonProps
  extends Omit<MuiButtonProps, "variant" | "size" | "color"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
}

const variantMap: Record<ButtonVariant, Pick<MuiButtonProps, "variant" | "color">> = {
  default: { variant: "contained", color: "primary" },
  destructive: { variant: "contained", color: "error" },
  outline: { variant: "outlined", color: "primary" },
  secondary: { variant: "contained", color: "secondary" },
  ghost: { variant: "text", color: "primary" },
  link: { variant: "text", color: "primary" },
};

const sizeMap: Record<ButtonSize, MuiButtonProps["size"]> = {
  default: "medium",
  sm: "small",
  lg: "large",
  icon: "medium",
};

export function Button({
  variant = "default",
  size = "default",
  asChild = false,
  children,
  sx,
  ...props
}: ButtonProps) {
  const muiProps = {
    ...variantMap[variant],
    size: sizeMap[size],
    sx: {
      minWidth: size === "icon" ? 40 : undefined,
      width: size === "icon" ? 40 : undefined,
      px: size === "icon" ? 0 : undefined,
      gap: 1,
      textTransform: "none",
      ...sx,
    },
    ...props,
  };

  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<Record<string, unknown>>;
    const { children: childChildren, ...childProps } = child.props;
    return (
      <MuiButton component={child.type as ElementType} {...muiProps} {...childProps}>
        {childChildren as ReactNode}
      </MuiButton>
    );
  }

  return <MuiButton {...muiProps}>{children}</MuiButton>;
}

export function buttonVariants() {
  return "";
}
