/**
 * Tạo bản nhỏ cho ảnh trong public/album để album lướt mượt. Ảnh gốc không bị sửa.
 * Chạy lại sau khi thêm hoặc đổi ảnh trong public/album: npm run anh
 */
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

/** Cạnh dài của mỗi bản nhỏ, tính bằng px. */
const SIZES = [480, 800];
const ROOT = fileURLToPath(new URL('../public/album/', import.meta.url));
const LIST = path.join(ROOT, 'album.js');

const source = await readFile(LIST, 'utf8');
const album = JSON.parse(source.slice(source.indexOf('{'), source.lastIndexOf('}') + 1));
const jobs = [...album.photos, ...(album.stories ?? [])].flatMap(({ file }) => SIZES.map((size) => ({ file, size })));

const changed = async (file) => (await stat(file).catch(() => null))?.mtimeMs ?? 0;
let made = 0;
async function work() {
  for (let job = jobs.pop(); job; job = jobs.pop()) {
    const from = path.join(ROOT, job.file);
    const to = path.join(ROOT, `nho-${job.size}`, job.file.replace(/\.\w+$/, '.webp'));
    if ((await changed(to)) > (await changed(from))) continue;
    await mkdir(path.dirname(to), { recursive: true });
    await sharp(from).rotate().resize(job.size, job.size, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toFile(to);
    made++;
  }
}
await Promise.all(Array.from({ length: 4 }, work));

if (JSON.stringify(album.sizes) !== JSON.stringify(SIZES)) {
  const clean = source.replace(/\n "sizes": \[[^\]]*\],/, '');
  await writeFile(LIST, clean.replace('{', `{\n "sizes": ${JSON.stringify(SIZES)},`));
}
console.log(`Đã tạo ${made} bản nhỏ.`);
