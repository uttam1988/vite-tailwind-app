import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-gray-900">
        Welcome to Vite + React + Tailwind
      </h1>
      <p className="text-lg text-gray-600">
        This project is powered by{" "}
        <strong>Vite</strong>, <strong>React 19</strong>,{" "}
        <strong>Tailwind CSS 4</strong>, and{" "}
        <strong>TanStack Router</strong>.
      </p>
      <div className="rounded-lg bg-indigo-50 p-6">
        <h2 className="text-xl font-semibold text-indigo-700">Get Started</h2>
        <p className="mt-2 text-gray-600">
          Edit <code className="rounded bg-gray-200 px-1.5 py-0.5 text-sm">src/routes/index.tsx</code> to modify this page.
        </p>
      </div>
    </div>
  );
}
