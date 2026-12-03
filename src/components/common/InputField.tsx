import type { ErrorLike } from "@apollo/client";
import type { ChangeEventHandler } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import { Input } from "@/components/ui/input";
import type { PropsWithPlaceholder } from "@/types";

interface Props extends PropsWithPlaceholder {
  type: string;
  onChange?: ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
  value?: string;
  minLength?: number;
  error?: ErrorLike;
  isDisabled?: boolean
}

function InputField({
  placeholder,
  type,
  onChange,
  value,
  minLength = 6,
  error,
  isDisabled
}: Props) {
  return (
    <FlexWrapper className="items-center flex-col relative w-full">
      <Input
        className="rounded-none h-10 max-w-140 relative"
        placeholder={placeholder}
        type={type}
        onChange={onChange}
        value={value}
        minLength={minLength}
        // biome-ignore lint/complexity/noUselessTernary: it won't work otherwise
        aria-invalid={error ? true : false}
        disabled={isDisabled}
      />
    </FlexWrapper>
  );
}

export default InputField;
