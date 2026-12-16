import { cn } from "cn";
import type { ComponentProps, PropsWithChildren } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";

interface Props extends PropsWithChildren {
  className?: string;
  props?: ComponentProps<"div">;
}

function CvMetadataWrapper({ children, className, ...props }: Props) {
  return (
    <FlexWrapper className={cn("gap-5 flex-col", className)} {...props}>
      {children}
    </FlexWrapper>
  );
}

export default CvMetadataWrapper;
