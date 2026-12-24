import { useEffect, useRef, useState } from 'react';
import { addPhotos, explain } from './addPhotos';
import { Dialog } from './Dialog';
import { WORDS } from './options';
import { Pic } from './Pic';
import type { Photo, Store } from './types';

type Props = { slide: number; photos: Photo[]; texts: Record<string, string>; store: Store; onClose: () => void };

const FIELDS = {
  cover: { key: 'names', title: 'Tên hai bạn', label: 'Dòng chữ dưới vòng hoa', max: 60 },
  end: { key: 'letter', title: 'Lời nhắn Giáng sinh', label: 'Lời nhắn bên cây thông', max: 600 },
};

/** Bảng sửa của một trang: 0 là bìa, 1 đến 12 là tháng, 13 là trang cuối. */
export function EditSheet({ slide, photos, texts, store, onClose }: Props) {
  const isMonth = slide >= 1 && slide <= 12;
  const field = isMonth ? { key: `m${slide}`, title: `Tháng ${slide}`, label: 'Kỉ niệm của tháng', max: 400 } : slide === 0 ? FIELDS.cover : FIELDS.end;
  const [text, setText] = useState(texts[field.key] ?? '');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [asking, setAsking] = useState('');
  const saved = useRef(text);
  const latest = useRef(text);
  latest.current = text;

  async function save() {
    const value = latest.current;
    if (value === saved.current) return true;
    const before = saved.current;
    saved.current = value;
    try {
      await store.saveText(field.key, value);
      return true;
    } catch (error) {
      saved.current = before;
      setNote(`Chưa lưu được chữ. ${explain(error)}`);
      return false;
    }
  }
  const saveRef = useRef(save);
  saveRef.current = save;

  // Tự lưu khi ngừng gõ một lúc.
  useEffect(() => {
    const t = setTimeout(() => void saveRef.current(), 900);
    return () => clearTimeout(t);
  }, [text]);

  async function close() {
    if (await save()) onClose();
  }

  async function onPick(input: HTMLInputElement) {
    const files = [...(input.files ?? [])];
    input.value = '';
    if (!files.length) return;
    setBusy(true);
    const r = await addPhotos(store, files, slide, (done, total, percent) =>
      setNote(percent === undefined ? `Đang thêm ${done}/${total}` : `Đang đổi video ${done}/${total}: ${percent}%`),
    );
    setBusy(false);
    setNote([r.added && `Đã thêm ${r.added} ảnh hoặc video.`, r.failed && `${r.failed} mục chưa thêm được. ${r.reason}`].filter(Boolean).join(' '));
  }

  async function run(job: Promise<void>) {
    setAsking('');
    try {
      await job;
      setNote('');
    } catch (error) {
      setNote(`Chưa lưu được. ${explain(error)}`);
    }
  }

  return (
    <Dialog className="sheet" label={field.title} onClose={close}>
      <div className="sheet-body">
        <h2>{field.title}</h2>
        {isMonth && (
          <ul className="thumbs">
            {photos.map((p, i) => (
              <li key={p.id}>
                <Pic photo={p} sizes="200px" alt={`${p.video ? 'Video' : 'Ảnh'} ${i + 1}`} />
                {p.video && <b className="tag">Video</b>}
                {asking === p.id ? (
                  <div className="ask">
                    <button onClick={() => run(store.removePhoto(p.id))}>Xoá {p.video ? 'video' : 'ảnh'}</button>
                    <button onClick={() => setAsking('')}>Giữ lại</button>
                  </div>
                ) : (
                  <div>
                    {i > 0 ? <button onClick={() => run(store.setOrder(p.id, photos[0].order - 1))}>Lên đầu</button> : <span>Đứng đầu</span>}
                    <button onClick={() => setAsking(p.id)} aria-label={`Xoá mục ${i + 1}`}>Xoá</button>
                  </div>
                )}
              </li>
            ))}
            <li className="add">
              <label aria-disabled={busy}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V19M5 12H19" /></svg>
                Thêm ảnh, video
                <input id="photos" type="file" accept="image/*,.heic,.heif,video/*" multiple disabled={busy} onChange={(e) => onPick(e.currentTarget)} />
              </label>
            </li>
          </ul>
        )}
        {WORDS && (
          <label className="field">
            {field.label}
            {slide === 0 ? (
              <input id="memory" value={text} maxLength={field.max} onChange={(e) => setText(e.target.value)} />
            ) : (
              <textarea id="memory" rows={isMonth ? 3 : 6} value={text} maxLength={field.max} onChange={(e) => setText(e.target.value)} />
            )}
          </label>
        )}
      </div>
      <footer>
        <p role="status">{note}</p>
        <button className="btn main" id="done" onClick={close} disabled={busy}>
          Xong
        </button>
      </footer>
    </Dialog>
  );
}
