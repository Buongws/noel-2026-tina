import type { ComponentType } from 'react';
import { CREAM, HEART, HerLids, HimLids } from './faces';
import type { Pass } from './faces';

const BOX = '14 14 356 316';

type Props = {
  /** Vẽ hai lượt: lượt đầu (`rim`) là viền kem bao quanh, lượt sau là hình thật. */
  Scene: ComponentType<Pass>;
  /** Vị trí hai khuôn mặt, để mí mắt chớp đúng chỗ. Hình chỉ có một người thì bỏ người kia. */
  him?: string;
  her?: string;
  steam?: string;
};

/** Khung chung cho hình chibi từng tháng: thở nhẹ, chớp mắt, tim bay, khói nếu có. */
export function Chibi({ Scene, him, her, steam }: Props) {
  return (
    <div className="chibi" aria-hidden="true">
      <div className="breathe">
        <svg viewBox={BOX}>
          <g stroke={CREAM} strokeWidth="11" strokeLinejoin="round">
            <Scene rim />
          </g>
          <g strokeLinejoin="round">
            <Scene />
          </g>
        </svg>
        <svg viewBox={BOX} className="blink">
          {her && (
            <g transform={her}>
              <HerLids />
            </g>
          )}
          {him && (
            <g transform={him}>
              <HimLids />
            </g>
          )}
        </svg>
      </div>
      {steam && (
        <svg viewBox={BOX} className="steam">
          <path d={steam} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".6" />
        </svg>
      )}
      <svg viewBox="-16 -16 32 32" className="heart">
        <path d={HEART} fill="#ff7a6b" stroke={CREAM} strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
