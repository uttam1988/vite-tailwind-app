import { createRootRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { Link } from "@tanstack/react-router";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isIllustration = pathname.startsWith("/illustration");

  // Illustration route has its own header/layout — just render Outlet
  if (isIllustration) {
    return (
      <>
        <Outlet />
        <TanStackRouterDevtools />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-tertiary-50 text-primary-dark">
      <nav className="border-b border-tertiary-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center gap-6 px-4 py-3">
          <span className="text-lg font-bold text-primary">MyApp</span>
          <Link
            to="/"
            className="text-sm font-medium hover:text-primary [&.active]:text-primary"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="text-sm font-medium hover:text-primary [&.active]:text-primary"
          >
            About
          </Link>
          <Link
            to="/illustration"
            className="text-sm font-medium hover:text-primary [&.active]:text-primary"
          >
            Illustration
          </Link>
        </div>
      </nav>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
      <TanStackRouterDevtools />
    </div>
  );
}
