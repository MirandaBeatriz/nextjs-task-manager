import { tv } from "tailwind-variants";

type ContainerProps = {
  size?: "sm" | "md" | "lg" | "full";
} & React.HTMLAttributes<HTMLDivElement>;

const style = tv({
  base: "mx-auto w-[calc(100%-3rem)]",
  variants: {
    size: {
      full: "max-w-full",
      lg: "max-w-[1280px]",
      md: "max-w-[1032px]",
      sm: "max-w-[720px]",
    },
  },
  defaultVariants: {
    size: "full",
  },
});

export function Container(props: ContainerProps) {
  const { size = "md", className = "", children, ...rest } = props;
  const sizeClass = style({ size, className });

  return (
    <div className={sizeClass} {...rest}>
      {children}
    </div>
  );
}
