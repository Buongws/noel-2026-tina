import type { ComponentType } from 'react';
import { AutumnLake } from './AutumnLake';
import { Badminton } from './Badminton';
import { Birthday } from './Birthday';
import { GiftDinner } from './GiftDinner';
import { GrillDate } from './GrillDate';
import { HueTrip } from './HueTrip';
import { Princess } from './Princess';
import { SeaTrip } from './SeaTrip';
import { SteakDate } from './SteakDate';
import { SunsetRoses } from './SunsetRoses';
import { TetVisit } from './TetVisit';
import { WarmWinter } from './WarmWinter';

/** Hình chibi riêng của từng tháng, đứng cạnh lời. Tháng nào không có thì bỏ trống. */
export const CHIBI: Partial<Record<number, ComponentType>> = {
  1: GrillDate,
  2: TetVisit,
  3: SteakDate,
  4: Birthday,
  5: Princess,
  6: Badminton,
  7: SeaTrip,
  8: HueTrip,
  9: AutumnLake,
  10: SunsetRoses,
  11: GiftDinner,
  12: WarmWinter,
};
