import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";

export default defineConfig({
  name: "default",
  title: "The Pace Running Studio",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || "dgzpi1z3",
  dataset: process.env.SANITY_STUDIO_DATASET || "production",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Conteúdo")
          .items([
            S.documentTypeListItem("linkPage").title("Páginas de Links"),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
  },
  studio: {
    components: {},
  },
});
