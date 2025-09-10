import React, { useState } from "react";
import UserList from "./pages/UserList";
import UserForm from "./pages/UserForm";
import type { User } from "./store/users";
import { eventBus } from "shell/eventBus";

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [editUser, setEditUser] = useState<User | null>(null);

  const add = (u: User) => setUsers((prev) => [...prev, u]);

  const update = (u: User) => {
    setUsers((prev) => prev.map((x) => (x.id === u.id ? u : x)));
    setEditUser(null); // clear after update
  };

  const select = (id: number) => {
    const user = users.find((u) => u.id === id) || null;
    setEditUser(user);
    eventBus.publish("user.selected", { id });
    eventBus.publish("notification.show", {
      type: "success",
      message: `User selected: ${user?.name}`,
    });
  };

  const del = (id: number) => {
    setUsers((prev) => prev.filter((x) => x.id !== id));
    eventBus.publish("user.deleted", { id });
    eventBus.publish("notification.show", {
      type: "success",
      message: `User deleted`,
    });
    if (editUser?.id === id) setEditUser(null); // clear if deleted user was being edited
  };

  return (
    <div>
      <h2>User Module</h2>
      <UserForm onAdd={add} onUpdate={update} editUser={editUser} />
      <UserList users={users} onSelect={select} onDelete={del} />
    </div>
  );
}
