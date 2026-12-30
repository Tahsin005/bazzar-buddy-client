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
