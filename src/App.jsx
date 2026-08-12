import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  FileJson,
  RefreshCw,
  Workflow,
} from "lucide-react";

import {
  useMemo,
  useState,
} from "react";

import Header from "./components/Header";
import ProviderSelector from "./components/ProviderSelector";
import ShipmentSummary from "./components/ShipmentSummaey";
import Timeline from "./components/Timeline";

import {
  providers,
  providerList,
} from "./data/providers";

import {
  normalizeTracking,
} from "./utils/normalizeTracking";

export default function App() {
  const [
    selectedProvider,
    setSelectedProvider,
  ] = useState("shopify");

  const shipment = useMemo(() => {
    const provider =
      providers[selectedProvider];

    if (!provider) {
      return {
        provider: "Unknown",
        shipmentId: "Unknown",
        events: [],
      };
    }

    return normalizeTracking(
      selectedProvider,
      provider.data
    );
  }, [selectedProvider]);

  const currentProvider =
    providers[selectedProvider];

  return (
    <div className="min-h-screen bg-slate-50">

      <Header />

      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">

        {/* ==================================================
            TOP SECTION
        ================================================== */}

        <section className="grid gap-5 md:grid-cols-[0.9fr_1.1fr] lg:grid-cols-[0.8fr_1.2fr]">

          {/* Unified tracking card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300 sm:p-7 lg:p-8">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm">
              <Boxes
                size={24}
                strokeWidth={1.9}
              />
            </div>

            <div className="mt-5">
              <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                Unified tracking
              </span>

              <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Shipment tracking
                <br className="hidden sm:block" />
                <span className="text-blue-600">
                  {" "}timeline
                </span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-6 text-slate-500 sm:text-base">
                View shipment events from
                different tracking providers
                in a unified timeline.
              </p>
            </div>
          </div>

          {/* Provider + flow card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300 sm:p-7 lg:p-8">

            <ProviderSelector
              providers={providerList}
              selectedProvider={
                selectedProvider
              }
              onChange={
                setSelectedProvider
              }
            />

            {/* Normalization flow */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">

              {/* Raw */}
              <div className="flex min-h-[72px] flex-col justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300 sm:flex-row sm:items-center">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <FileJson
                    size={19}
                  />
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Raw data
                  </p>

                  <p className="text-xs text-slate-400">
                    Provider format
                  </p>
                </div>

              </div>

              <ArrowRight
                size={20}
                className="mx-auto hidden text-slate-400 sm:block"
              />

              {/* Normalized */}
              <div className="flex min-h-[72px] flex-col justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300 sm:flex-row sm:items-center">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Workflow
                    size={19}
                  />
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Normalized
                  </p>

                  <p className="text-xs text-slate-400">
                    Common format
                  </p>
                </div>

              </div>

              <ArrowRight
                size={20}
                className="mx-auto hidden text-slate-400 sm:block"
              />

              {/* Timeline */}
              <div className="flex min-h-[72px] flex-col justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300 sm:flex-row sm:items-center">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Boxes
                    size={19}
                  />
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Timeline
                  </p>

                  <p className="text-xs text-slate-400">
                    Shared UI
                  </p>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* ==================================================
            SELECTED PROVIDER
        ================================================== */}

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Selected provider
              </p>

              <h3 className="mt-1 text-lg font-bold text-slate-900">
                {currentProvider?.name ||
                  "Unknown"}
              </h3>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Data normalized successfully
            </div>

          </div>

          <ShipmentSummary
            shipment={shipment}
          />
        </section>

        {/* ==================================================
            TIMELINE
        ================================================== */}

        <div className="mt-5">
          <Timeline
            events={shipment.events}
          />
        </div>

        {/* ==================================================
            FOOTER
        ================================================== */}

        <footer className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">

          <p className="font-semibold text-slate-600">
            JAXL Shipment Tracking
          </p>

          <div className="flex items-center gap-2">
            <RefreshCw
              size={13}
            />

            <span>
              Provider data normalized and
              displayed in unified timeline
            </span>
          </div>

        </footer>

      </main>
    </div>
  );
}