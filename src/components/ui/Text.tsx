import { tv } from "tailwind-variants";

type TextProps = {
  size?: "xs" | "sm" | "md" | "lg";
} & React.HTMLAttributes<HTMLElement>;

const style = tv({
  base: "",
  variants: {
    size: {
      xs: "text-xs",
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
    },
  },
});

export function Text(props: TextProps) {
  const { size = "md", className, children, ...rest } = props;

  return (
    <p className={style({ size, className })} {...rest}>
      {children}
    </p>
  );
}
