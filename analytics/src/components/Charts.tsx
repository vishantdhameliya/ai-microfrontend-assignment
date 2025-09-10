import React, { useEffect, useState } from "react";
import { eventBus } from "shell/eventBus";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

type Point = { label: string; value: number };

export default function Charts() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const unsub1 = eventBus.subscribe("user.created", () =>
      setCount((c) => c + 1)
    );
    const unsub2 = eventBus.subscribe("user.deleted", () =>
      setCount((c) => Math.max(0, c - 1))
    );
    const unsub3 = eventBus.subscribe("data.refresh", () => setCount(0));
    return () => {
      unsub1();
      unsub2();
      unsub3();
    };
  }, []);

  const data: Point[] = [{ label: "Users", value: count }];

  return (
    <div style={{ border: "1px solid #ccc", padding: 12 }}>
      <h3>Analytics</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="label" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="value" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
