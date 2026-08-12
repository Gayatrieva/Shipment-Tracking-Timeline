const STATUS_DETAILS = {
  booked: {
    label: "Booked",
    description:
      "Shipment has been booked.",
  },

  label_purchased: {
    label: "Label Purchased",
    description:
      "Shipping label has been created.",
  },

  picked_up: {
    label: "Picked Up",
    description:
      "Package has been picked up.",
  },

  in_transit: {
    label: "In Transit",
    description:
      "Package is currently in transit.",
  },

  out_for_delivery: {
    label: "Out for Delivery",
    description:
      "Package is out for delivery.",
  },

  delivered: {
    label: "Delivered",
    description:
      "Package has been delivered.",
  },

  rto_initiated: {
    label: "Return to Origin",
    description:
      "Delivery attempt failed and the shipment is being returned to the sender.",
  },

  unknown: {
    label: "Unknown Status",
    description:
      "Shipment status information is currently unavailable.",
  },
};

/* ---------------------------------------
   Normalize status
--------------------------------------- */

function normalizeStatus(status) {
  if (!status) {
    return "unknown";
  }

  return String(status)
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_");
}

/* ---------------------------------------
   Status details
--------------------------------------- */

function getStatusDetails(status) {
  const normalizedStatus =
    normalizeStatus(status);

  return (
    STATUS_DETAILS[normalizedStatus] ||
    STATUS_DETAILS.unknown
  );
}

/* ---------------------------------------
   Shopify timestamp
   ISO format
--------------------------------------- */

function parseShopifyDate(value) {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? null
    : date;
}

/* ---------------------------------------
   Shiprocket timestamp

   DD-MM-YYYY HH:mm:ss
--------------------------------------- */

function parseShiprocketDate(value) {
  if (!value) {
    return null;
  }

  const match = String(value).match(
    /^(\d{2})-(\d{2})-(\d{4})\s+(\d{2}):(\d{2}):(\d{2})$/
  );

  if (!match) {
    return null;
  }

  const [
    ,
    day,
    month,
    year,
    hour,
    minute,
    second,
  ] = match;

  const date = new Date(
    Number(year),
    Number(month) - 1,
    Number(day),
    Number(hour),
    Number(minute),
    Number(second)
  );

  return Number.isNaN(date.getTime())
    ? null
    : date;
}

/* ---------------------------------------
   NimbusPost timestamp

   Unix seconds
--------------------------------------- */

function parseNimbusPostDate(value) {
  if (
    value === null ||
    value === undefined
  ) {
    return null;
  }

  const numericValue = Number(value);

  if (!Number.isFinite(numericValue)) {
    return null;
  }

  const date = new Date(
    numericValue * 1000
  );

  return Number.isNaN(date.getTime())
    ? null
    : date;
}

/* ---------------------------------------
   Create common event
--------------------------------------- */

function createEvent({
  status,
  timestamp,
  description,
  provider,
}) {
  const normalizedStatus =
    normalizeStatus(status);

  const details =
    getStatusDetails(
      normalizedStatus
    );

  return {
    id: `${normalizedStatus}-${timestamp?.getTime() ?? "unknown"}`,

    status: normalizedStatus,

    label: details.label,

    timestamp,

    description:
      typeof description === "string" &&
      description.trim()
        ? description.trim()
        : details.description,

    provider,
  };
}

/* ---------------------------------------
   Shopify
--------------------------------------- */

function normalizeShopify(data) {
  return {
    provider: "Shopify",

    shipmentId:
      data?.order_id || "Unknown",

    events: Array.isArray(data?.events)
      ? data.events.map((event) =>
          createEvent({
            status: event.status,

            timestamp:
              parseShopifyDate(
                event.timestamp
              ),

            description:
              event.message,

            provider: "shopify",
          })
        )
      : [],
  };
}

/* ---------------------------------------
   Shiprocket
--------------------------------------- */

function normalizeShiprocket(data) {
  return {
    provider: "Shiprocket",

    shipmentId:
      data?.awb_number || "Unknown",

    events: Array.isArray(
      data?.tracking_data
    )
      ? data.tracking_data.map(
          (event) =>
            createEvent({
              status:
                event.current_status,

              timestamp:
                parseShiprocketDate(
                  event.status_date
                ),

              description: "",

              provider: "shiprocket",
            })
        )
      : [],
  };
}

/* ---------------------------------------
   NimbusPost
--------------------------------------- */

function normalizeNimbusPost(data) {
  return {
    provider: "NimbusPost",

    shipmentId:
      data?.shipment_id || "Unknown",

    events: Array.isArray(
      data?.history
    )
      ? data.history.map(
          (event) =>
            createEvent({
              status:
                event.event_status,

              timestamp:
                parseNimbusPostDate(
                  event.event_time
                ),

              description: "",

              provider: "nimbuspost",
            })
        )
      : [],
  };
}

/* ---------------------------------------
   Remove duplicate events

   Same status + timestamp
--------------------------------------- */

function removeDuplicates(events) {
  const seen = new Set();

  return events.filter((event) => {
    const timestamp =
      event.timestamp?.getTime();

    const key =
      `${event.status}-${timestamp}`;

    if (seen.has(key)) {
      return false;
    }

    seen.add(key);

    return true;
  });
}

/* ---------------------------------------
   Sort oldest → newest
--------------------------------------- */

function sortChronologically(events) {
  return [...events].sort(
    (first, second) =>
      first.timestamp.getTime() -
      second.timestamp.getTime()
  );
}

/* ---------------------------------------
   Main normalization function
--------------------------------------- */

export function normalizeTracking(
  provider,
  data
) {
  let tracking;

  switch (provider) {
    case "shopify":
      tracking =
        normalizeShopify(data);
      break;

    case "shiprocket":
      tracking =
        normalizeShiprocket(data);
      break;

    case "nimbuspost":
      tracking =
        normalizeNimbusPost(data);
      break;

    default:
      tracking = {
        provider: "Unknown",
        shipmentId: "Unknown",
        events: [],
      };
  }

  const validEvents =
    tracking.events.filter(
      (event) => event.timestamp
    );

  const uniqueEvents =
    removeDuplicates(validEvents);

  const sortedEvents =
    sortChronologically(
      uniqueEvents
    );

  return {
    ...tracking,
    events: sortedEvents,
  };
}

/* ---------------------------------------
   Format date/time
--------------------------------------- */

export function formatDateTime(date) {
  if (!date) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat(
    "en-IN",
    {
      dateStyle: "medium",
      timeStyle: "short",
    }
  ).format(date);
}