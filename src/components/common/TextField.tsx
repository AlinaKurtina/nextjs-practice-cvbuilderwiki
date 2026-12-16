import { cn } from "cn";
import FlexWrapper from "@/components/common/FlexWrapper";
import type { PropsWithPlaceholder } from "@/types";
import { Textarea } from "../ui/textarea";

interface Props extends PropsWithPlaceholder {
  name: string;
  defaultValue?: string;
  isDisabled?: boolean;
  error?: string;
  isInvalid?: boolean;
}

function TextField({
  name,
  placeholder,
  defaultValue,
  isDisabled,
  error,
  isInvalid,
}: Props) {
  const hasError = Boolean(error) || isInvalid;

  return (
    <FlexWrapper className="group flex-col items-start relative w-full max-w-140">
      <label
        htmlFor={name}
        className={cn(
          "block text-xs mb-1 transition-opacity duration-150",
          hasError ? "text-(--input-error)" : "text-(--input-label)",
          "opacity-0 group-focus-within:opacity-100 group-has-[textarea:not(:placeholder-shown)]:opacity-100 group-has-[textarea:disabled]:opacity-100",
        )}
      >
        {placeholder}
      </label>

      <Textarea
        id={name}
        name={name}
        placeholder={placeholder}
        defaultValue={defaultValue}
        disabled={isDisabled}
        aria-invalid={hasError}
        className={cn(
          "w-full min-h-32 p-3 rounded-none bg-transparent text-sm leading-relaxed text-(--input-text)",
          "border border-(--input-border) shadow-none outline-none ring-0 focus-visible:ring-0",
          "placeholder:text-(--input-border)",
          "hover:border-(--input-border-hover) focus:border-(--input-border-hover)",
          "disabled:bg-(--input-disabled-bg) disabled:border-(--input-border) disabled:text-(--input-disabled-text) disabled:opacity-100 disabled:cursor-not-allowed",
          "aria-invalid:border-(--input-error) aria-invalid:hover:border-(--input-error) aria-invalid:focus:border-(--input-error)",
        )}
      />

      {error && (
        <span className="block text-xs text-(--input-error) mt-1">
          {error}
        </span>
      )}
    </FlexWrapper>
  );
}

export default TextField;