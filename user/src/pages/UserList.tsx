import React from "react";
import type { User } from "../store/users";

type Props = {
  users: User[];
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function UserList({ users, onSelect, onDelete }: Props) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 12 }}>
      <h3>Users</h3>
      {users.length === 0 && <div>No users yet.</div>}
      <ul>
        {users.map((u) => (
          <li
            key={u.id}
            style={{ display: "flex", gap: 8, alignItems: "center" }}
          >
            <span>{u.name}</span>
            <button onClick={() => onSelect(u.id)}>Select</button>
            <button onClick={() => onDelete(u.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
