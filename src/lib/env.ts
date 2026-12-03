export const env = {
  appName: import.meta.env.VITE_APP_NAME ?? "Pilar",
  appEnv: import.meta.env.VITE_APP_ENV ?? "development",
  enable3dStats: import.meta.env.VITE_ENABLE_3D_STATS === "true",
} as const;
