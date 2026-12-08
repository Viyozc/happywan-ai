import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "happywan-ai",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-08",
    compatibilityFlags: ["nodejs_compat"],
    domains: ["happywanai.site", "www.happywanai.site"],
    workersDev: true,
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      DB: bindings.d1({ name: "happywan-db" }),
      MEDIA: bindings.r2({ name: "happywan-media" }),
      HAPPYWAN_API_KEY: bindings.secret(),
      HAPPYWAN_WORKSPACE_HOST: bindings.text(""),
      HAPPYWAN_MOCK: bindings.text("1"),
      NEXT_PUBLIC_SITE_URL: bindings.text("https://happywanai.site"),
    },
  }),
});
