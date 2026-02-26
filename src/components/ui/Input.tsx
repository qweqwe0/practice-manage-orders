import { forwardRef } from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export const Input = forwardRef<HTMLInputElement, Props>(function Input(
  { label, error, className = "", ...props },
  ref
) {
  return (
    <label className="block">
      {label && <div className="mb-1 text-sm text-black/70">{label}</div>}
      <input
        ref={ref}
        className={`w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-black/20 ${
          error ? "border-red-400" : "border-black/10"
        } ${className}`}
        {...props}
      />
      {error && <div className="mt-1 text-xs text-red-600">{error}</div>}
    </label>
  );
});