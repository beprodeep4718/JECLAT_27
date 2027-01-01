import { loadEnvConfig } from "@next/env";
import { defineCliConfig } from "sanity/cli";

// the same .env.local the site uses
loadEnvConfig(process.cwd(), true, { info: () => {}, error: console.error });

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  },
});
