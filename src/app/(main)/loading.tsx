import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 md:px-10 xl:px-16 pt-32 pb-24 flex flex-col items-center justify-center gap-4 min-h-[50vh]">
      <Loader2 className="size-8 text-emerald-900 dark:text-emerald-400 animate-spin" />
      <p className="text-neutral-500 dark:text-zinc-500 text-sm font-medium">
        Loading...
      </p>
    </div>
  );
}
