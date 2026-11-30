import type { ErrorLike } from "@apollo/client";
import type { ChangeEventHandler } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import { Input } from "@/components/ui/input";
import type { PropsWithPlaceholder } from "@/types";
import ErrorSpan from "@/components/common/ErrorSpan";

interface Props extends PropsWithPlaceholder {
  type: string;
  onChange: ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
  value: string;
  minLength?: number;
  error?: ErrorLike;
}

// TODO: ERRORS MAP???

function InputField({
  placeholder,
  type,
  onChange,
  value,
  minLength = 6,
  error,
}: Props) {
  return (
    <FlexWrapper className="items-center flex-col relative">
      <Input
        className="rounded-none h-10 max-w-140 relative"
        placeholder={placeholder}
        type={type}
        onChange={onChange}
        value={value}
        minLength={minLength}
        // biome-ignore lint/complexity/noUselessTernary: <explanation>
        aria-invalid={error ? true : false}
      />
      {error && <ErrorSpan errorMessage="Invalid input" />}
    </FlexWrapper>
  );
}

export default InputField;
