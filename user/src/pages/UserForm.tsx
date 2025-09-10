import React, { useEffect, useState } from "react";
import { createUser, User } from "../store/users";
import { eventBus } from "shell/eventBus";

type Props = {
  onAdd: (u: User) => void;
  onUpdate: (u: User) => void;
  editUser: User | null;
};

export default function UserForm({ onAdd, onUpdate, editUser }: Props) {
  const [name, setName] = useState("");

  // whenever editUser changes, preload form
  useEffect(() => {
    if (editUser) {
      setName(editUser.name);
    } else {
      setName("");
    }
  }, [editUser]);

  const submit = () => {
    if (!name.trim()) return;

    if (editUser) {
      const updated = { ...editUser, name };
      onUpdate(updated);
      eventBus.publish("user.updated", updated);
      eventBus.publish("notification.show", {
        type: "success",
        message: `User ${updated.name} updated`,
      });
    } else {
      const u = createUser(name);
      onAdd(u);
      eventBus.publish("user.created", u);
      eventBus.publish("notification.show", {
        type: "success",
        message: `User ${u.name} created`,
      });
    }

    setName("");
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 12 }}>
      <h3>{editUser ? "Edit User" : "Add User"}</h3>
      <input
        placeholder="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={submit}>{editUser ? "Update" : "Add"}</button>
      <button onClick={() => setName("")}>Reset</button>
    </div>
  );
}
