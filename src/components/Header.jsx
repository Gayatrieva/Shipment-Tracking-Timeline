import {
  Activity,
  Boxes,
} from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 lg:py-0">

        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
            <Boxes
              size={21}
              strokeWidth={2}
            />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              JAXL
            </h1>

            <p className="hidden text-xs text-slate-400 sm:block">
              Shipment Tracking
            </p>
          </div>
        </div>

        {/* System status */}
        <div className="flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />

            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>

          <Activity
            size={14}
            className="text-emerald-600"
          />

          <span className="text-xs font-semibold text-emerald-700 sm:text-sm">
            System online
          </span>
        </div>

      </div>
    </header>
  );
}