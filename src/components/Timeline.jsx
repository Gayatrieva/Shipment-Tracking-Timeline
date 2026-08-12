import {
  CalendarDays,
  Clock3,
} from "lucide-react";

import StatusIcon from "./StatusIcon";

import {
  formatDateTime,
} from "../utils/normalizeTracking";

function getStatusBadge(status) {
  const styles = {
    booked:
      "bg-blue-50 text-blue-700",

    label_purchased:
      "bg-violet-50 text-violet-700",

    picked_up:
      "bg-indigo-50 text-indigo-700",

    in_transit:
      "bg-blue-50 text-blue-700",

    out_for_delivery:
      "bg-amber-50 text-amber-700",

    delivered:
      "bg-emerald-50 text-emerald-700",

    rto_initiated:
      "bg-rose-50 text-rose-700",

    unknown:
      "bg-slate-100 text-slate-600",
  };

  return (
    styles[status] ||
    styles.unknown
  );
}

export default function Timeline({
  events = [],
}) {
  /* Empty state */
  if (!events.length) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex min-h-[300px] flex-col items-center justify-center px-6 text-center">

          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-50 text-slate-400">
            <CalendarDays
              size={24}
              strokeWidth={1.8}
            />
          </div>

          <h2 className="mt-4 text-base font-bold text-slate-800">
            No tracking events
          </h2>

          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
            No shipment history is
            currently available for this
            provider.
          </p>

        </div>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Header */}
      <div className="border-b border-slate-100 px-5 py-5 sm:px-6 lg:px-7">

        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900">
              Shipment history
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Tracking events from oldest
              to newest
            </p>
          </div>

          <div className="text-xs font-medium text-slate-400">
            {events.length}{" "}
            {events.length === 1
              ? "event"
              : "events"}
          </div>

        </div>
      </div>

      {/* Events */}
      <div className="px-4 py-6 sm:px-7 sm:py-8 lg:px-8">

        <div className="relative">

          {/* Timeline line */}
          <div className="absolute bottom-6 left-[22px] top-6 w-px bg-slate-200 sm:left-[23px]" />

          <div className="space-y-8 sm:space-y-9">

            {events.map(
              (event, index) => {
                const isLatest =
                  index ===
                  events.length - 1;

                return (
                  <article
                    key={event.id}
                    className="relative flex gap-4 rounded-3xl border border-transparent bg-white px-4 py-4 transition duration-200 ease-out hover:border-slate-200 hover:bg-slate-50 hover:shadow-sm sm:gap-5"
                  >

                    {/* Icon */}
                    <StatusIcon
                      status={event.status}
                      latest={isLatest}
                    />

                    {/* Content */}
                    <div className="min-w-0 flex-1 pb-1">

                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">

                        {/* Main event information */}
                        <div className="min-w-0">

                          <div className="flex flex-wrap items-center gap-2">

                            <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                              {event.label}
                            </h3>

                            {isLatest && (
                              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                                Latest
                              </span>
                            )}

                          </div>

                          <span
                            className={`
                              mt-2
                              inline-flex
                              rounded-full
                              px-2.5
                              py-1
                              text-[11px]
                              font-semibold
                              ${getStatusBadge(
                                event.status
                              )}
                            `}
                          >
                            {event.status}
                          </span>

                        </div>

                        {/* Date */}
                        <div className="flex shrink-0 items-center gap-1.5 text-xs text-slate-400 sm:pt-1">

                          <Clock3
                            size={14}
                            strokeWidth={1.8}
                          />

                          <time
                            dateTime={
                              event.timestamp
                                ? event.timestamp.toISOString()
                                : undefined
                            }
                          >
                            {formatDateTime(
                              event.timestamp
                            )}
                          </time>

                        </div>

                      </div>

                      {/* Description */}
                      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
                        {event.description}
                      </p>

                    </div>
                  </article>
                );
              }
            )}

          </div>
        </div>
      </div>
    </section>
  );
}