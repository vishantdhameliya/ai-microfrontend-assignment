import React, { useEffect, useState } from "react";
import { eventBus } from "shell/eventBus";

type ToastMsg = {
  id: number;
  type: "success" | "error";
  message: string;
  expiresAt: number;
};

export default function Toast() {
  const [queue, setQueue] = useState<ToastMsg[]>([]);

  useEffect(() => {
    const add = (p: { type: "success" | "error"; message: string }) => {
      const msg: ToastMsg = {
        id: Date.now(),
        ...p,
        expiresAt: Date.now() + 3000,
      };
      setQueue((prev) => [...prev, msg]);
    };

    const unsub1 = eventBus.subscribe("notification.show", add as any);
    // Pattern subscriptions for ".success" or ".error" if you emit those:
    const unsub2 = eventBus.subscribePattern(".error", (payload: any) =>
      add({ type: "error", message: String(payload?.message || "Error") })
    );
    const unsub3 = eventBus.subscribePattern(".success", (payload: any) =>
      add({ type: "success", message: String(payload?.message || "Success") })
    );

    const timer = setInterval(() => {
      const now = Date.now();
      setQueue((prev) => prev.filter((m) => m.expiresAt > now));
    }, 300);

    return () => {
      unsub1();
      unsub2();
      unsub3();
      clearInterval(timer);
    };
  }, []);

  const dismiss = (id: number) =>
    setQueue((prev) => prev.filter((m) => m.id !== id));

  return (
    <div
      style={{
        position: "fixed",
        right: 16,
        bottom: 16,
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
    >
      {queue.map((m) => (
        <div
          key={m.id}
          style={{
            minWidth: 220,
            padding: "10px 12px",
            borderRadius: 8,
            background: m.type === "success" ? "#d1f7d1" : "#ffd8d8",
            color: "#222",
            boxShadow: "0 4px 12px rgba(0,0,0,.12)",
          }}
        >
          <div
            style={{ display: "flex", justifyContent: "space-between", gap: 8 }}
          >
            <b>{m.type.toUpperCase()}</b>
            <button onClick={() => dismiss(m.id)}>x</button>
          </div>
          <div>{m.message}</div>
        </div>
      ))}
    </div>
  );
}
