import {
  Check,
  CircleAlert,
  CircleDot,
  Package,
  RotateCcw,
  Truck,
} from "lucide-react";

const statusIcons = {
  booked: Package,
  label_purchased: Package,
  picked_up: Check,
  in_transit: Truck,
  out_for_delivery: Truck,
  delivered: Check,
  rto_initiated: RotateCcw,
  unknown: CircleAlert,
};

const statusStyles = {
  booked:
    "bg-blue-50 text-blue-600",

  label_purchased:
    "bg-violet-50 text-violet-600",

  picked_up:
    "bg-indigo-50 text-indigo-600",

  in_transit:
    "bg-blue-50 text-blue-600",

  out_for_delivery:
    "bg-amber-50 text-amber-600",

  delivered:
    "bg-emerald-50 text-emerald-600",

  rto_initiated:
    "bg-rose-50 text-rose-600",

  unknown:
    "bg-slate-100 text-slate-500",
};

export default function StatusIcon({
  status,
  latest = false,
}) {
  const Icon =
    statusIcons[status] ||
    CircleDot;

  const style =
    statusStyles[status] ||
    statusStyles.unknown;

  return (
    <div className="relative z-10 shrink-0">

      <div
        className={`
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-full
          ring-4
          ring-white
          ${style}
        `}
      >
        <Icon
          size={19}
          strokeWidth={2}
        />
      </div>

      {latest && (
        <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />

          <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-white" />
        </span>
      )}

    </div>
  );
}