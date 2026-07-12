export default function RememberMe() {
  return (
    <div className="flex items-center justify-between text-sm">
      <label className="flex items-center gap-2 text-gray-600">
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-gray-300 text-emerald-700 focus:ring-emerald-200"
        />
        Remember me
      </label>

      <a href="#" className="font-medium text-emerald-700 hover:underline">
        Forgot password?
      </a>
    </div>
  );
}
