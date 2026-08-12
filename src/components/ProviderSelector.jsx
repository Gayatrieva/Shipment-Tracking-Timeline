import {
  ChevronDown,
  Database,
} from "lucide-react";

export default function ProviderSelector({
  providers,
  selectedProvider,
  onChange,
}) {
  return (
    <div className="w-full">
      <label
        htmlFor="provider"
        className="mb-2 block text-sm font-semibold text-slate-800"
      >
        Tracking provider
      </label>

      <div className="relative">
        <Database
          size={18}
          strokeWidth={1.8}
          className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400"
        />

        <select
          id="provider"
          value={selectedProvider}
          onChange={(event) =>
            onChange(
              event.target.value
            )
          }
          className="
            w-full
            appearance-none
            rounded-xl
            border
            border-slate-200
            bg-white
            py-3.5
            pl-11
            pr-11
            text-sm
            font-semibold
            text-slate-800
            shadow-sm
            outline-none
            transition-all
            duration-200
            hover:border-slate-300
            focus:border-blue-400
            focus:ring-4
            focus:ring-blue-50
          "
        >
          {providers.map(
            (provider) => (
              <option
                key={provider.id}
                value={provider.id}
              >
                {provider.name}
              </option>
            )
          )}
        </select>

        <ChevronDown
          size={18}
          strokeWidth={2}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
      </div>
    </div>
  );
}