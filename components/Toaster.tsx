"use client";

import { useEffect, useSyncExternalStore } from "react";
import { dismissToast, toastStore } from "@/lib/toast";
import Icon from "./Icon";

/** Shows the current toast at the bottom of the screen. It closes itself after 8 seconds. */
export default function Toaster() {
  const toast = useSyncExternalStore(toastStore.subscribe, toastStore.get, () => null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(dismissToast, 8000);
    return () => window.clearTimeout(t);
  }, [toast]);

  if (!toast) return null;
  return (
    <div className="toaster" role={toast.kind === "error" ? "alert" : "status"}>
      <div className={`toast ${toast.kind}`} key={toast.id}>
        <span className="toast-icon"><Icon name={toast.kind === "success" ? "check" : "lock"} size={18} /></span>
        <div className="toast-body">
          {toast.title && <strong>{toast.title}</strong>}
          <p>{toast.text}</p>
          {toast.action && <a className="toast-action" href={toast.action.href} target="_blank" rel="noopener noreferrer">{toast.action.label}</a>}
        </div>
        <button type="button" className="toast-x" onClick={dismissToast} aria-label="Close message">×</button>
      </div>
    </div>
  );
}
