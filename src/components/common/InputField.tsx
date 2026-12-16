import type { ErrorLike } from "@apollo/client";
import { cn } from "cn";
import type { ChangeEventHandler } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import { Input } from "@/components/ui/input";
import type { PropsWithPlaceholder } from "@/types";

interface Props extends PropsWithPlaceholder {
  type: string;
  label?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  defaultValue?: string;
  minLength?: number;
  error?: ErrorLike | string;
  isDisabled?: boolean;
  name?: string;
  value?: string;
  required?: boolean;
  className?: string;
}

function InputField({
  placeholder,
  label,
  type,
  onChange,
  defaultValue,
  minLength = 6,
  error,
  isDisabled,
  name,
  value,
  required,
  className,
  ...props
}: Props) {
  const displayLabel = label ?? placeholder;

  return (
    <FlexWrapper
      className={cn(
        "group flex-col items-start relative w-full max-w-140",
        className,
      )}
    >
      {displayLabel && (
        <label
          htmlFor={name}
          className={cn(
            "block text-xs mb-1 transition-opacity duration-150",
            error ? "text-(--input-error)" : "text-(--input-label)",
            error || isDisabled || Boolean(value) || Boolean(defaultValue)
              ? "opacity-100"
              : "opacity-0 group-focus-within:opacity-100 group-has-[input:not(:placeholder-shown)]:opacity-100",
          )}
        >
          {displayLabel}
        </label>
      )}

      <Input
        id={name}
        className={cn(
          "w-full h-12! px-3 rounded-none bg-transparent text-sm text-(--input-text)",
          "border border-(--input-border) shadow-none outline-none ring-0 focus-visible:ring-0",
          "placeholder:text-(--input-border)",
          "hover:border-(--input-border-hover) focus:border-(--input-border-hover)",
          "disabled:bg-(--input-border) disabled:border-(--input-border) disabled:text-(--input-disabled-text) disabled:opacity-100 disabled:cursor-not-allowed",
          "aria-invalid:border-(--input-error) aria-invalid:hover:border-(--input-error) aria-invalid:focus:border-(--input-error)",
        )}
        placeholder={placeholder}
        type={type}
        onChange={onChange}
        value={value}
        defaultValue={defaultValue}
        minLength={minLength}
        // biome-ignore lint/complexity/noUselessTernary: it won't work otherwise
        aria-invalid={error ? true : false}
        disabled={isDisabled}
        name={name}
        required={required}
        {...props}
      />
    </FlexWrapper>
  );
}

export default InputField;
