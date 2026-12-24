import { memo } from 'react';
import type { CSSProperties } from 'react';
import { StoryTime } from './chibi/StoryTime';
import { STORY_CAPTION } from './options';
import { Pic } from './Pic';
import type { Photo } from './types';

type Props = { stories: Photo[]; month: number; near: boolean; load: boolean; onOpen: (month: number, index: number) => void };

/** Tất cả story của năm trên một trang, theo thứ tự ngày đăng. */
export const StorySlide = memo(function StorySlide({ stories, month, near, load, onOpen }: Props) {
  return (
    <section className="slide month story" aria-label="Story 2026">
      <header>
        <h2>
          <span>Story</span>
          <b>2026</b>
        </h2>
        <button className="btn" id="play-stories" onClick={() => onOpen(month, 0)}>
          Xem lần lượt
        </button>
      </header>
      <ul className="stories">
        {stories.map((s, i) => (
          <li key={s.id} style={{ '--i': i } as CSSProperties}>
            <button onClick={() => onOpen(month, i)} aria-label={`Story ${i + 1}, tháng ${s.month}`}>
              <Pic photo={s} sizes={i ? '(min-width: 860px) 10vw, 20vw' : '(min-width: 860px) 20vw, 40vw'} load={load} first={near} />
              <i>{s.month}</i>
            </button>
          </li>
        ))}
      </ul>
      <div className="note">
        {near ? <StoryTime /> : <div className="chibi" />}
        <p className="memory">{STORY_CAPTION}</p>
      </div>
    </section>
  );
});
