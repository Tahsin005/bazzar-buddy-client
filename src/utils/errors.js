export const getErrorMessage = (data, fallback = 'Something went wrong. Please try again.') => {
  if (!data) return fallback;
  if (typeof data === 'string') return data;
  if (Array.isArray(data)) return data.map((item) => getErrorMessage(item, fallback)).join(' ');
  if (typeof data === 'object') {
    if (data.detail) return getErrorMessage(data.detail, fallback);
    if (data.error) return getErrorMessage(data.error, fallback);
    if (data.non_field_errors) return getErrorMessage(data.non_field_errors, fallback);
    const firstKey = Object.keys(data)[0];
    if (firstKey) return getErrorMessage(data[firstKey], fallback);
  }
  return fallback;
};

/**
 * Turn a DRF validation error payload into `{ field: message }` so forms can
 * attach messages to the input that caused them instead of only a toast.
 */
export const getFieldErrors = (data) => {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
  const result = {};
  Object.entries(data).forEach(([field, value]) => {
    if (field === 'detail' || field === 'non_field_errors' || field === 'error') return;
    result[field] = getErrorMessage(value, '');
  });
  return result;
};
