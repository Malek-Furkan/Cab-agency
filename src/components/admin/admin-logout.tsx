"use client";

import { useState } from "react";
import { LogOut } from "lucide-react";

export default function AdminLogout() {
  const [busy,setBusy]=useState(false);
  async function logout(){
    setBusy(true);
    await fetch("/api/admin/logout",{method:"POST"});
    window.location.href="/admin/login";
  }
  return <button onClick={logout} disabled={busy} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-slate-500 transition hover:bg-rose-50 hover:text-rose-700"><LogOut size={18}/>{busy?"Signing out...":"Sign out"}</button>;
}
