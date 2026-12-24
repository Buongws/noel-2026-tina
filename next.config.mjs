import { fileURLToPath } from 'node:url';

/** Xuất ra HTML tĩnh trong thư mục out/, không cần server. */
export default {
  output: 'export',
  // Nút của Next.js ở góc màn hình che mất dây đèn.
  devIndicators: false,
  turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
};
