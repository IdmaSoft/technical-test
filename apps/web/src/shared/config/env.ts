/** Only place that reads the build environment. Jest replaces this file with `env.mock.ts`. */
export const API_URL: string = (import.meta.env.VITE_API_URL as string | undefined) ?? '/api';
