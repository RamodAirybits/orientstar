import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/admin")({
  component: RedirectHome,
});

function RedirectHome() {
  return <Navigate to="/" replace />;
}
