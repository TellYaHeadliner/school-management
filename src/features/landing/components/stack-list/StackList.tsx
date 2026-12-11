import Tooltip from "@mui/material/Tooltip";

export function StackList({ data }: { data: { icon: React.ElementType; text: string }[] }) {
  return (
    <div className="flex items-center justify-center gap-6 py-8">
      {data.map((stack) => (
        <Tooltip key={stack.text} title={stack.text} arrow>
          <button type="button" aria-label={stack.text}>
            <stack.icon className="size-6" aria-hidden="true" />
          </button>
        </Tooltip>
      ))}
    </div>
  );
}
