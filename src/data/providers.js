import shopifyData from "./sample-shopify.json";
import shiprocketData from "./sample-shiprocket.json";
import nimbuspostData from "./sample-nimbuspost.json";

export const providers = {
  shopify: {
    id: "shopify",
    name: "Shopify",
    data: shopifyData,
  },

  shiprocket: {
    id: "shiprocket",
    name: "Shiprocket",
    data: shiprocketData,
  },

  nimbuspost: {
    id: "nimbuspost",
    name: "NimbusPost",
    data: nimbuspostData,
  },
};

export const providerList =
  Object.values(providers);