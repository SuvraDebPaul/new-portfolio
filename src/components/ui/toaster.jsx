"use client";

import * as Toast from "@radix-ui/react-toast";

export function Toaster() {
  return (
    <Toast.Provider swipeDirection="right">
      <Toast.Viewport className="fixed bottom-4 right-4 flex flex-col gap-2 w-80 z-50 outline-none" />
    </Toast.Provider>
  );
}
