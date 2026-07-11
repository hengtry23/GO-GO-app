export default function TermsCheckbox() {
  return (
    <label className="flex items-start gap-2 text-sm text-gray-600">
      <input
        type="checkbox"
        required
        className="mt-1 h-4 w-4 rounded border-gray-300 text-emerald-700 focus:ring-emerald-200"
      />

      <span>
        I agree to the{" "}
        <a href="#" className="font-medium text-emerald-700 hover:underline">
          Terms of Service
        </a>{" "}
        and{" "}
        <a href="#" className="font-medium text-emerald-700 hover:underline">
          Privacy Policy
        </a>
      </span>
    </label>
  );
}
