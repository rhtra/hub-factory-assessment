import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

const entities = [
  {
    id: "e1",
    name: {
      de: "Standorte",
      en: "Locations",
    },
    icon: "MapPin",
    key: "locations",
    stateFlow: {
      id: "s1",
      key: "",
      states: [
        {
          name: {
            de: "Neu",
            en: "New",
          },
          key: "NEW",
        },
      ],
      allowedTransitions: [],
      additionalRequiredFields: [],
    },
    attributes: [
      {
        id: "e1-a1",
        name: {
          de: "Addresse",
          en: "Address",
        },
        key: "address",
        type: "STRING",
        required: true,
      },
      {
        id: "e1-a2",
        name: {
          de: "Name",
          en: "Name",
        },
        key: "name",
        type: "STRING",
        required: true,
      },
      {
        id: "e1-a3",
        name: {
          de: "Kapazität",
          en: "Capacity",
        },
        key: "capacity",
        type: "NUMBER",
        required: true,
      },
      {
        id: "e1-a2",
        name: {
          de: "Umsatz",
          en: "Revenue",
        },
        key: "revenue",
        type: "PRICE",
        required: false,
      },
    ],
    entries: [
      {
        id: "e1-v1",
        state: "NEW",
        attributeValues: {
          address: "123 Industrial Way, Big City",
          name: "Main Warehouse",
          capacity: 10000,
          revenue: {
            amount: 10000,
            currency: "EUR",
          },
        },
      },
      {
        id: "e1-v2",
        state: "NEW",
        attributeValues: {
          address: "Katharinenstraße 7, 01169 Dresden",
          name: "Groove Station",
          capacity: 50,
        },
      },
      {
        id: "e1-v3",
        state: "NEW",
        attributeValues: {
          address: "Via Roma 1, 00100 Rome",
          name: "Pizza Tonys",
          capacity: 30,
          revenue: {
            amount: 9500000,
            currency: "EUR",
          },
        },
      },
    ],
  },
  {
    id: "e2",
    name: {
      de: "Artikel",
      en: "Articles",
    },
    icon: "Gem",
    key: "articles",
    stateFlow: {
      id: "s2",
      key: "",
      states: [
        {
          name: {
            de: "Neu",
            en: "New",
          },
          key: "NEW",
        },
        {
          name: {
            de: "Zurückgebracht",
            en: "Returned",
          },
          key: "RETURNED",
        },
        {
          name: {
            de: "In Reperatur",
            en: "In Refurbishment",
          },
          key: "IN_REFURBISHMENT",
        },
        {
          name: {
            de: "Recycled",
            en: "Recycled",
          },
          key: "RECYCLED",
        },
      ],
      allowedTransitions: [],
      additionalRequiredFields: [],
    },
    attributes: [
      {
        id: "e2-a1",
        name: {
          de: "Name",
          en: "Name",
        },
        key: "name",
        type: "TSTRING",
        required: true,
      },
      {
        id: "e2-a2",
        name: {
          de: "Kosten",
          en: "Cost",
        },
        key: "cost",
        type: "PRICE",
        required: false,
      },
      {
        id: "e2-a3",
        name: {
          de: "Losgröße",
          en: "Lot Size",
        },
        key: "lotSize",
        type: "NUMBER",
        required: false,
      },
      {
        id: "e2-a4",
        name: {
          de: "Gültig ab",
          en: "Valid from",
        },
        key: "validFrom",
        type: "NUMBER",
        required: true,
      },
      {
        id: "e2-a5",
        name: {
          de: "Einzigartig",
          en: "Unqiue",
        },
        key: "trackUnique",
        type: "BOOLEAN",
        required: false,
      },
    ],
    entries: [
      {
        id: "e2-v1",
        state: "NEW",
        attributeValues: {
          name: {
            de: "Marken-Kühler Klein V2",
            en: "Branded Cooler Small V2",
          },
          cost: {
            amount: 9.5,
            currency: "EUR",
          },
          lotSize: 10,
          validFrom: Date.now() + 30 * 24 * 60 * 60 * 1000,
          trackUnique: true,
        },
      },
      {
        id: "e2-v2",
        state: "IN_REFURBISHMENT",
        attributeValues: {
          name: {
            en: "120er Tiered Display RB",
          },
          validFrom: Date.now() - 15 * 24 * 60 * 60 * 1000,
          trackUnique: false,
        },
      },
      {
        id: "e2-v3",
        state: "NEW",
        attributeValues: {
          name: {
            en: "Beach Volleyball Set",
          },
          cost: {
            amount: 107.95,
            currency: "EUR",
          },
          validFrom: Date.now(),
          trackUnique: false,
        },
      },
      {
        id: "e2-v3",
        state: "RETURNED",
        attributeValues: {
          name: {
            de: "Crowner 288er Etagendisplay ORG",
            en: "Crowner 288er Tiered Display ORG",
          },
          cost: {
            amount: -5,
            currency: "EUR",
          },
          validFrom: Date.now() + 24 * 60 * 60 * 1000,
          trackUnique: true,
        },
      },
    ],
  },
];

const entityRegex = /^\/api\/customEntities\/(\w*|\d*)$/;
const entriesRegex = /^\/api\/customEntities\/(\w*|\d*)\/entries$/;
const entriesSearchRegex =
  /^\/api\/customEntities\/(\w*|\d*)\/entries\/search$/;

const mockApiPlugin = (): Plugin => ({
  name: "vite-plugin-mock-api",
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url === "/api/customEntities" && req.method === "GET") {
        res.setHeader("Content-Type", "application/json");
        res.statusCode = 200;
        res.end(
          JSON.stringify(entities.map((i) => ({ ...i, entries: undefined })))
        );
      } else if (req.url && entityRegex.test(req.url) && req.method === "GET") {
        const key = req.url.replace("/api/customEntities/", "");
        const entry = entities.find((i) => i.key === String(key));

        console.log("Entity call");

        if (entry) {
          res.setHeader("Content-Type", "application/json");
          res.statusCode = 200;
          res.end(JSON.stringify({ ...entry, entries: undefined }));
        } else {
          res.statusCode = 404;
          res.end("");
        }
      } else if (
        req.url &&
        entriesRegex.test(req.url) &&
        req.method === "GET"
      ) {
        const key = entriesRegex.exec(req.url)?.[1];
        const entry = entities.find((i) => i.key === String(key));

        if (entry) {
          res.setHeader("Content-Type", "application/json");
          res.statusCode = 200;
          res.end(JSON.stringify(entry.entries));
        } else {
          res.statusCode = 404;
          res.end("");
        }
      } else if (
        req.url &&
        entriesSearchRegex.test(req.url) &&
        req.method === "POST"
      ) {
        const key = entriesSearchRegex.exec(req.url)?.[1];
        const entry = entities.find((i) => i.key === String(key));

        if (entry) {
          res.setHeader("Content-Type", "application/json");
          res.statusCode = 200;
          res.end(JSON.stringify(entry.entries));
        } else {
          res.statusCode = 404;
          res.end("");
        }
      } else {
        next();
      }
    });
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), mockApiPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    open: true,
  },
});
