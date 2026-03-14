import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Header } from "../components/illustration";

export const Route = createFileRoute("/illustration")({
  component: IllustrationLayout,
});

function IllustrationLayout() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Outlet />
    </div>
  );
}
