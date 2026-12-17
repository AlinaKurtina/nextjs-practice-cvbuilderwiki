import { cn } from "cn";

function FlexWrapper({
  children,
  className,
  ref,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div ref={ref} className={cn("flex", className)} {...props}>
      {children}
    </div>
  );
}

export default FlexWrapper;
