// Prefix local paths with Vite's base URL so the site also works from a sub-path.
export const asset = (path) => {
  if (!path) return path;
  if (/^(https?:)?\/\//.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
};
