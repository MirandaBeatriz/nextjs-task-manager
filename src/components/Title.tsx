import { tv } from "tailwind-variants";

type TitleProps = {
  size?: "sm" | "md" | "lg" | "xl";
  tag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
} & React.HTMLAttributes<HTMLElement>;

const style = tv({
  base: "font-bold",
  variants: {
    size: {
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
      xl: "text-xl",
    },
  },
});

export function Title(props: TitleProps) {
  const { size = "md", tag = "h2", className, children, ...rest } = props;

  const Heading = tag;
  return (
    <Heading className={style({ size, className })} {...rest}>
      {children}
    </Heading>
  );
}
