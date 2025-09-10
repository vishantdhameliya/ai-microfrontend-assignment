import React, { Suspense } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import ThemeProvider, { useTheme } from "./components/ThemeProvider";

// Federated remotes
const UserApp = React.lazy(() => import("user/UserApp"));
const AnalyticsApp = React.lazy(() => import("analytics/AnalyticsApp"));
const NotificationsApp = React.lazy(
  () => import("notifications/NotificationsApp")
);

const Header = () => {
  const { theme, toggle } = useTheme();
  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        alignItems: "center",
        marginBottom: 12,
      }}
    >
      <h2 style={{ margin: 0, flex: 1 }}>Shell</h2>
      <button onClick={toggle}>Theme: {theme}</button>
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Header />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <ErrorBoundary>
          <Suspense fallback={<div>Loading User...</div>}>
            <UserApp />
          </Suspense>
        </ErrorBoundary>

        <ErrorBoundary>
          <Suspense fallback={<div>Loading Analytics...</div>}>
            <AnalyticsApp />
          </Suspense>
        </ErrorBoundary>
      </div>

      <div style={{ marginTop: 16 }}>
        <ErrorBoundary>
          <Suspense fallback={<div>Loading Notifications...</div>}>
            <NotificationsApp />
          </Suspense>
        </ErrorBoundary>
      </div>
    </ThemeProvider>
  );
}
