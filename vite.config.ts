// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only; the target is
//     set with NITRO_PRESET, aws_amplify for AWS Amplify Hosting), componentTagger (dev-only),
//     VITE_* env injection, @ path alias, React/TanStack dedupe, error logger plugins.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { loadEnv } from "vite";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const serverEnv = loadEnv(process.env.NODE_ENV || "development", process.cwd(), "");
Object.assign(process.env, serverEnv);

// AWS Amplify Hosting does not pass the app's environment variables to the server at
// runtime, so the server-only settings below are written into the server build.
// They stay on the server: none of them start with VITE_, so none reach the browser.
const SERVER_ENV_KEYS = [
  "SUPABASE_URL",
  "SUPABASE_PUBLISHABLE_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "APP_AWS_REGION",
  "BEDROCK_MODEL_ID",
  "TRANSCRIBE_BUCKET",
  "MAIL_FROM",
];
const define = Object.fromEntries(
  SERVER_ENV_KEYS.filter((key) => process.env[key]).map((key) => [
    `process.env.${key}`,
    JSON.stringify(process.env[key]),
  ]),
);

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    environments: {
      ssr: { define },
    },
  },
});
