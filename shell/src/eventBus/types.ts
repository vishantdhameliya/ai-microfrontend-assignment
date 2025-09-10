export type EventMap = {
  "user.created": { id: number; name: string };
  "user.updated": { id: number; name: string };
  "user.deleted": { id: number };
  "user.selected": { id: number };
  "data.refresh": undefined;
  "theme.changed": { theme: "light" | "dark" };
  "notification.show": { type: "success" | "error"; message: string };
  "notification.clear": { id: number };
};

// Utility for pattern channels such as ".error" | ".success"
export type Pattern = string; // e.g., ".error", ".success", "user.*"
export type EventName = keyof EventMap;
