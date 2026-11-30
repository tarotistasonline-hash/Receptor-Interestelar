import React, { useState } from "react";
import { Download, Smartphone, X, Share } from "lucide-react";
import { usePWAInstall } from "../hooks/usePWAInstall";

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuideModal(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={
          compact
            ? "flex items-center gap-1.5 rounded-lg bg-cyan-600/90 hover:bg-cyan-500 text-slate-950 font-mono font-bold text-[11px] px-2.5 py-1.5 shadow-md border border-cyan-400/60 transition-all cursor-pointer"
            : "flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 border border-cyan-300/70 text-xs font-extrabold shadow-[0_0_16px_rgba(34,211,238,0.28)] transition-all cursor-pointer"
        }
        title={
          isInstallable
            ? "Instalar Receptor Interestelar como aplicación en tu dispositivo"
            : isIOS
            ? "Cómo instalar en iPhone o iPad"
            : "Instalar como aplicación en móvil o escritorio"
        }
      >
        {isIOS ? <Smartphone className="w-4 h-4 shrink-0" /> : <Download className="w-4 h-4 shrink-0" />}
        <span>{isIOS ? "Instalar en iOS" : "Instalar App"}</span>
      </button>

      {showGuideModal && (
        <div
          className="fixed inset-0 z-[10080] flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-4"
          onClick={() => setShowGuideModal(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-slate-900 border border-cyan-500/40 p-5 shadow-2xl space-y-4 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-cyan-400" />
                <h3 className="text-sm font-bold text-white">
                  {isIOS ? "Instalar en iPhone / iPad" : "Instalar como Aplicación"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                aria-label="Cerrar instrucciones de instalación"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
                <p>
                  1. Toca el botón <strong className="text-white inline-flex items-center gap-1"><Share className="w-3.5 h-3.5 text-cyan-400" /> Compartir</strong> en la barra de Safari.
                </p>
                <p>
                  2. Desliza hacia abajo y selecciona <strong className="text-emerald-300">Añadir a pantalla de inicio</strong>.
                </p>
                <p>
                  3. Toca <strong className="text-white">Añadir</strong> arriba a la derecha para abrirla en pantalla completa.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
                <p>
                  1. Abre el enlace público de la aplicación directamente en <strong className="text-white">Chrome</strong> o <strong className="text-white">Edge</strong> (fuera de vistas integradas).
                </p>
                <p>
                  2. Toca el menú del navegador (<strong className="text-cyan-300">⋮</strong>) o el icono de instalación en la barra de direcciones.
                </p>
                <p>
                  3. Selecciona <strong className="text-emerald-300">Instalar aplicación / Añadir a pantalla de inicio</strong>.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-bold border border-slate-700 transition-colors cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  );
};
