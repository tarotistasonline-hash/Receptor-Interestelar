import React from "react";
import { WifiOff } from "lucide-react";
import { useOnlineStatus } from "../hooks/usePWAInstall";

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-[10060] flex items-center gap-2 rounded-xl bg-amber-950/95 border border-amber-400/70 px-3.5 py-2 text-xs font-mono font-bold text-amber-200 shadow-xl backdrop-blur-md">
      <WifiOff className="w-3.5 h-3.5 text-amber-400 animate-pulse shrink-0" />
      <span>Modo Sin Conexión — Usando caché local</span>
    </div>
  );
};
