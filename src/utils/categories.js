import { apiFetch } from './api';

let cachedCategories = null;
let pendingRequest = null;

/**
 * Categories are read-only and shared by the Products, AddProducts and
 * EditProducts pages. Cache the first successful response for the lifetime
 * of the tab so navigating between them does not refetch every time.
 */
export const loadCategories = () => {
  if (cachedCategories) return Promise.resolve(cachedCategories);
  if (!pendingRequest) {
    pendingRequest = apiFetch('/product/category/', { auth: false })
      .then((data) => {
        cachedCategories = Array.isArray(data) ? data : (data.results ?? []);
        return cachedCategories;
      })
      .catch((error) => {
        pendingRequest = null;
        throw error;
      });
  }
  return pendingRequest;
};

export const clearCategoryCache = () => {
  cachedCategories = null;
  pendingRequest = null;
};
