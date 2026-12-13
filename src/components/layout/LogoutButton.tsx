"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { LOGIN_PATH } from "@/lib/auth";
import { authService } from "@/services/authService";

/** @param keLogin halaman tujuan setelah keluar (login pedagang, atau Portal Pengelola untuk staf) */
export function LogoutButton({ keLogin = LOGIN_PATH }: { keLogin?: string }) {
  const router = useRouter();
  const [sedangKeluar, setSedangKeluar] = useState(false);

  const logout = async () => {
    if (sedangKeluar) return;
    setSedangKeluar(true);
    try {
      const result = await authService.logout();
      router.replace(keLogin);
      router.refresh();
      if (!result.ok && result.message) window.alert(result.message);
    } finally {
      setSedangKeluar(false);
    }
  };

  return (
    <button
      type="button"
      onClick={logout}
      disabled={sedangKeluar}
      className="mt-3 flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-rose-300 transition-colors hover:bg-rose-500/15 hover:text-rose-200 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <LogOut size={18} className="shrink-0" />
      {sedangKeluar ? "Keluar..." : "Keluar Akun"}
    </button>
  );
}