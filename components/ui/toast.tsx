"use client";

import * as React from "react";
import { Toaster as Sonner, toast as sonnerToast } from "sonner";

export type ToastActionElement = React.ReactElement;
export type ToastProps = {
  id?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = (props: ToasterProps) => (
  <Sonner position="top-right" richColors closeButton {...props} />
);

export { Toaster, sonnerToast as toast };
