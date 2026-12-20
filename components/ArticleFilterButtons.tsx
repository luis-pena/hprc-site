"use client";

import { useEventContext } from "@/hooks/useEventContext";
import { Button } from "./ui/button";

export default function ArticleFilterButtons() {
  const { data } = useEventContext();

  const labels = [
    "All",
    ...new Set(
      data.flatMap((article) => article.events.map((item) => item.label)),
    ),
  ];

  console.log(labels);
  return (
    <>
      {data && (
        <div className="flex gap-2">
          {labels.map((label, index) => (
            <Button
              className="px-3 py-2 bg-white text-black hover:bg-black hover:text-white border border-black rounded-full"
              key={index}
            >
              {label}
            </Button>
          ))}
        </div>
      )}
    </>
  );
}
