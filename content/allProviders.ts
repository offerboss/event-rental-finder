import { arizonaProviders } from "@/content/providersArizona";
import { texasProviders } from "@/content/providersTexas";
import { providers } from "@/content/providers";

// Every state's providers, for provider profile pages and the sitemap. State
// directories import their own list so one state never leaks into another.
export const allProviders = [...providers, ...arizonaProviders, ...texasProviders];
