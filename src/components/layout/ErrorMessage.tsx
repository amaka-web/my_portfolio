import { errorMessages } from "@/data";

export default function ErrorMessage({ code }: { code: number }) {
  const message = errorMessages || errorMessages.default;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
      <div className="text-center">
        <h1 className="font-display text-6xl font-bold text-[var(--accent)] mb-4">
          {code}
        </h1>
        <p className="font-mono text-lg text-[var(--text-primary)]">{message}</p>
      </div>
    </div>
  );
}