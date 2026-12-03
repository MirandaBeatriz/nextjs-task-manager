"use client";

import { useState } from "react";
import { tv } from "tailwind-variants";
import { Button } from "@/src/components/ui";

const style = tv({
  base: "px-2 py-1 ",
  variants: {
    active: {
      true: "bg-purple-600",
      false: "bg-gray-600",
    },
  },
});

export function TaskFilter(props: {
  onChange?: (value: "all" | "pending" | "completed") => void;
}) {
  const [option, setOption] = useState<"all" | "pending" | "completed">("all");

  function handleChange(value: "all" | "pending" | "completed") {
    props.onChange?.(value);
    setOption(value);
  }

  return (
    <div className="flex gap-2">
      <Button
        className={style({ active: option === "all" })}
        onClick={() => handleChange("all")}
      >
        Todas
      </Button>
      <Button
        className={style({ active: option === "pending" })}
        onClick={() => handleChange("pending")}
      >
        Pendentes
      </Button>
      <Button
        className={style({ active: option === "completed" })}
        onClick={() => handleChange("completed")}
      >
        Concluídas
      </Button>
    </div>
  );
}
