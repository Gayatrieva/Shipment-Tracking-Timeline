import {
  CheckCircle2,
  Package,
} from "lucide-react";

export default function ShipmentSummary({
  shipment,
}) {
  const latestEvent =
    shipment?.events?.[
      shipment.events.length - 1
    ];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 lg:p-6">

      <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition duration-200 ease-out hover:border-slate-300 hover:shadow-md sm:p-5 md:flex-row md:items-center md:justify-between">

        {/* Shipment information */}
        <div className="flex min-w-0 items-center gap-4">

          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 sm:h-16 sm:w-16">
            <Package
              size={28}
              strokeWidth={1.8}
            />
          </div>

          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Shipment ID
            </p>

            <h2 className="mt-1 truncate text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              {shipment?.shipmentId ||
                "N/A"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {shipment?.provider ||
                "Unknown"}{" "}
              tracking
            </p>
          </div>
        </div>

        {/* Current status */}
        <div className="flex items-center gap-3 border-t border-slate-100 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2
              size={22}
              strokeWidth={2}
            />
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Current status
            </p>

            <p className="mt-1 text-lg font-bold text-emerald-600">
              {latestEvent?.label ||
                "Unknown"}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}