import { ButtonHTMLAttributes, forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { tv } from "tailwind-variants";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

const style = tv({
  base: "bg-purple-900 hover:bg-purple-600 text-white py-2 px-4 rounded font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
});

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ asChild, className, children, ...rest }, ref) => {
    const Component = asChild ? Slot : "button";

    return (
      <Component className={style({ className })} ref={ref} {...rest}>
        {children}
      </Component>
    );
  },
);
