import React from "react";
import WhatsAppSettings from "./WhatsAppSettings";

export default function WhatsApp() {
  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 dark:bg-[#09090B] dark:text-zinc-100">
      <div className="mx-auto max-w-[1600px] space-y-5 p-4 sm:p-6 lg:p-7">
        <WhatsAppSettings />
      </div>
    </div>
  );
}