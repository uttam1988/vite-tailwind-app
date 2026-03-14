interface Step {
  label: string;
  completed: boolean;
  active: boolean;
}

const steps: Step[] = [
  { label: "Choose a client", completed: false, active: false },
  { label: "Select a product", completed: true, active: false },
  { label: "Manage allocations", completed: false, active: false },
  { label: "Withdrawals", completed: false, active: false },
];

export function Aside() {
  return (
    <aside className="w-full self-start">
      {/* Heading + action buttons */}
      <h2 className="text-xl font-bold text-primary-dark">
        Create new illustration
      </h2>
      <div className="mt-3 flex flex-wrap gap-3">
        <button className="rounded-full border border-primary px-4 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-secondary-light">
          Save as draft
        </button>
        <button className="rounded-full border border-primary px-4 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-secondary-light">
          Use a template
        </button>
      </div>

      {/* Stepper */}
      <nav className="relative">
        <ul className="space-y-0">
          {steps.map((step, index) => (
            <li key={step.label} className="relative flex items-start gap-3">
              {/* Vertical connector line */}
              {index < steps.length - 1 && (
                <span className="absolute left-2.25 top-6 h-full w-0.5 bg-tertiary-200" />
              )}

              {/* Step indicator */}
              <span
                className={`relative z-10 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                  step.completed
                    ? "border-green-600 bg-green-600 text-white"
                    : "border-tertiary-300 bg-white"
                }`}
              >
                {step.completed && (
                  <svg
                    className="h-3 w-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </span>

              {/* Step label */}
              <span
                className={`pb-6 text-sm ${
                  step.completed
                    ? "font-medium text-primary-dark"
                    : "text-tertiary-500"
                }`}
              >
                {step.label}
              </span>
            </li>
          ))}
        </ul>
      </nav>

      {/* Generate button */}
      <button className="mt-4 w-full rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-secondary-dark">
        Generate your illustration &rarr;
      </button>
    </aside>
  );
}
