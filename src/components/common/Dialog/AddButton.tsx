import { cn } from "cn";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ButtonProps extends React.ComponentProps<"button"> {
  item: string;
  className?: string;
}

function AddButton({ item, className, ...props }: ButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      className={cn(
        "text-(--main-gray-dark) p-5 flex gap-2 cursor-pointer",
        className,
      )}
      {...props}
    >
      <Plus />
      <span className="text-xs">ADD {item.toUpperCase()}</span>
    </Button>
  );
}

export default AddButton;
