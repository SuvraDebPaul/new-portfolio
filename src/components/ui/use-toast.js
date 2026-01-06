"use client";

import * as Toast from "@radix-ui/react-toast";
import { useState } from "react";

export function useToast() {
  const [open, setOpen] = useState(false);
  const [toastData, setToastData] = useState({});

  const toast = ({ title, description, className }) => {
    setToastData({ title, description, className });
    setOpen(true);
  };

  const ToastComponent = (
    <Toast.Root
      open={open}
      onOpenChange={setOpen}
      className={`bg-white/10 backdrop-blur-lg rounded-xl p-4 shadow-lg ${toastData.className}`}
    >
      <Toast.Title className="font-semibold">{toastData.title}</Toast.Title>
      <Toast.Description className="text-sm mt-1">
        {toastData.description}
      </Toast.Description>
    </Toast.Root>
  );

  return { toast, ToastComponent };
}
