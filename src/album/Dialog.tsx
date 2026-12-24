import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

type Props = { className: string; label: string; onClose: () => void; children: ReactNode };

/** <dialog> sẵn có của trình duyệt: giữ tiêu điểm bên trong và đóng bằng Esc. */
export function Dialog({ className, label, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (!el.open) el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      onCancel={(e) => {
        // Đóng hộp chọn ảnh cũng phát ra "cancel", chỉ nhận của chính dialog.
        if (e.target !== ref.current) return;
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {children}
    </dialog>
  );
}
