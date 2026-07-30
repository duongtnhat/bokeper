import {
  Box,
  Card as MuiCard,
  Typography,
} from "@mui/material";
import type * as React from "react";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <MuiCard className={className} variant="outlined" {...props} />;
}

export function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <Box className={className} sx={{ p: 3, pb: 1.5 }} {...props} />;
}

export function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <Typography className={className} component="h3" variant="h6" {...props} />;
}

export function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <Typography className={className} color="text.secondary" variant="body2" {...props} />;
}

export function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <Box className={className} sx={{ p: 3, pt: 0 }} {...props} />;
}

export function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <Box className={className} sx={{ p: 3, pt: 0 }} {...props} />;
}
