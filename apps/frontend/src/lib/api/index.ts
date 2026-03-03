export { api, apiUrl, get, post, patch, del } from "./client";
export { getHealth } from "./health";
export type { HealthResponse } from "./health";
export {
  listMyStores,
  getStore,
  listStoreProducts,
  createStore,
  updateStore,
  deleteStore,
  createProduct,
} from "./stores";
export type { ListStoreProductsOpts } from "./stores";
export {
  getProduct,
  updateProduct,
  deleteProduct,
  searchProducts,
  listProductVariants,
  createProductVariant,
  updateProductVariant,
  deleteProductVariant,
} from "./products";
export type { SearchProductsOpts } from "./products";
export { getStoreStats, refreshStoreStats } from "./statistics";
