import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-4xl font-bold text-gray-900">About</h1>
      <p className="text-lg text-gray-600">
        A modern React application scaffolded with the latest tooling.
      </p>
      <ul className="list-disc pl-6 space-y-1 text-gray-700">
        <li>Vite 6 — lightning-fast dev server and build</li>
        <li>React 19 — latest React with concurrent features</li>
        <li>Tailwind CSS 4 — utility-first CSS, zero config</li>
        <li>TanStack Router — type-safe, file-based routing</li>
        <li>TypeScript — full type safety</li>
      </ul>
    </div>
  );
}
