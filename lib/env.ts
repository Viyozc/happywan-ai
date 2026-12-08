import { env } from "cloudflare:workers";

export type AppEnv = {
  DB: D1Database;
  MEDIA: R2Bucket;
  ASSETS: Fetcher;
  HAPPYWAN_API_KEY: string;
  HAPPYWAN_WORKSPACE_HOST: string;
  HAPPYWAN_MOCK: string;
};

export function getEnv(): AppEnv {
  return env as unknown as AppEnv;
}

export function isMockMode(appEnv = getEnv()): boolean {
  if (!appEnv.HAPPYWAN_API_KEY) return true;
  return appEnv.HAPPYWAN_MOCK === "1" || appEnv.HAPPYWAN_MOCK === "true";
}
