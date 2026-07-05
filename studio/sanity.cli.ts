import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || "dgzpi1z3",
    dataset: process.env.SANITY_STUDIO_DATASET || "production",
  },
});
