import * as React from "react";
import { cn } from "@/lib/utils";
export function Button({ className, asChild, variant: _variant, size: _size, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean; variant?: string; size?: string }) {
  if (asChild) { const child = React.Children.only(props.children) as React.ReactElement<{className?: string}>; return React.cloneElement(child, { className: cn("inline-flex items-center justify-center gap-2", className, child.props.className) }); }
  return <button className={cn("inline-flex items-center justify-center gap-2", className)} {...props} />;
}
