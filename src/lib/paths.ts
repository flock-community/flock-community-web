/** "/contact.html" -> "/contact", "/index.html" -> "/", "/cases/" -> "/cases" */
export const cleanPath = (path = ''): string =>
  path.replace(/(index)?\.html$/, '').replace(/(.)\/$/, '$1') || '/';
