import { useId } from "react";
import type { InputHTMLAttributes } from "react";

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  description?: string;
}

export function Checkbox({
  id,
  label,
  description,
  className = "",
  disabled,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;
  const descriptionId = description ? `${checkboxId}-description` : undefined;

  return (
    <div className="flex items-start gap-3">
      <div className="flex min-h-11 min-w-11 shrink-0 items-center justify-center">
        <input
          id={checkboxId}
          type="checkbox"
          disabled={disabled}
          aria-describedby={descriptionId}
          className={[
            "h-5 w-5 rounded border border-border bg-background accent-accent transition-colors duration-150",
            "disabled:opacity-50",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />
      </div>

      <label
        htmlFor={checkboxId}
        className={[
          "flex min-h-11 flex-1 flex-col justify-center py-2 select-none",
          disabled ? "opacity-60" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <span className="text-sm font-medium text-foreground">{label}</span>
        {description ? (
          <span id={descriptionId} className="mt-0.5 text-xs text-muted">
            {description}
          </span>
        ) : null}
      </label>
    </div>
  );
}
