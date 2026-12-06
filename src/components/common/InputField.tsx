import type { ErrorLike } from "@apollo/client";
import type { ChangeEventHandler } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import { Input } from "@/components/ui/input";
import type { PropsWithPlaceholder } from "@/types";

interface Props extends PropsWithPlaceholder {
  type: string;
  onChange?: ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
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
  return (
    <FlexWrapper className="items-center flex-col relative w-full">
      <Input
        className="rounded-none h-10 max-w-140 relative"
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
