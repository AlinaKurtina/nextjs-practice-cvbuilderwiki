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
  error?: ErrorLike;
  isDisabled?: boolean;
  name?: string;
  value?: string;
  required?: boolean;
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
  ...props
}: Props) {
  const displayLabel = label ?? placeholder;

  return (
    <FlexWrapper className="group flex-col items-start relative w-full max-w-140">
      {displayLabel && (
        <label
          htmlFor={name}
          className={cn(
            "block text-xs mb-1 transition-opacity duration-150",
            error ? "text-[#C62828]" : "text-[#666666]",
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
          "w-full h-11 px-3 rounded-none bg-transparent text-sm text-[#1F1F1F]",
          "border border-[#BDBDBD] shadow-none outline-none ring-0 focus-visible:ring-0",
          "placeholder:text-[#BDBDBD]",
          "hover:border-[#4F4F4F] focus:border-[#4F4F4F]",
          "disabled:bg-[#BDBDBD] disabled:border-[#BDBDBD] disabled:text-[#A3A3A3] disabled:opacity-100 disabled:cursor-not-allowed",
          "aria-invalid:border-[#C62828] aria-invalid:hover:border-[#C62828] aria-invalid:focus:border-[#C62828]",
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
