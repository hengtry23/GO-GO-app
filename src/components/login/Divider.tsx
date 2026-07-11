export default function Divider() {
  return (
    <div className="relative">

      <div className="absolute inset-0 flex items-center">

        <div className="w-full border-t border-gray-300" />

      </div>

      <div className="relative flex justify-center">

        <span className="bg-white dark:bg-zinc-900 px-4 text-xs font-semibold tracking-widest text-gray-400">
          OR EMAIL
        </span>

      </div>

    </div>
  );
}