import { User } from "lucide-react";

type NameInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function NameInput({ value, onChange }: NameInputProps) {
  return (
    <div className="space-y-2">
      <label htmlFor="name" className="text-sm font-medium text-gray-700">
        Full name
      </label>

      <div className="relative">
        <User
          size={20}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          id="name"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Sok Dara"
          required
          className="w-full rounded-xl border text-black border-gray-300 bg-white dark:bg-zinc-900 py-3 pl-10 pr-4 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200"
        />
      </div>
    </div>
  );
}
