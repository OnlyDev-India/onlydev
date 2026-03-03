export const LINKS = {
  HOME: "/",
  DASHBOARD: "/dashboard",
  STORES: "/dashboard/stores",
  STORE: (slug: string) => `/dashboard/stores/${slug}`,
  PRODUCTS: (slug: string) => `/dashboard/stores/${slug}/products`,
  PRODUCT: (storeSlug: string, productId: string) =>
    `/dashboard/stores/${storeSlug}/products/${productId}/edit`,
  NEW_PRODUCT: (slug: string) => `/dashboard/stores/${slug}/products/new`,
  SETTINGS: (slug: string) => `/dashboard/stores/${slug}/settings`,
  PROFILE: "/profile",
  ACCOUNT_SETTINGS: "/settings",
  CREATE_STORE: "/new-store",
};