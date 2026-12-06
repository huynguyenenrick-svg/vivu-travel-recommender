import {
  STYLE_LABELS,
  SEASON_LABELS,
  COMPANION_LABELS,
  BUDGET_LABELS,
  MONTH_LABELS
} from './constants.js';
import { VN_NORTH_CENTRAL } from './vn-north-central.js';
import { VN_SOUTH_ISLANDS } from './vn-south-islands.js';
import { VN_EXPANSION } from './vn-expansion.js';
import { INTL_ASIA } from './intl-asia.js';
import { INTL_WORLD } from './intl-world.js';

export {
  STYLE_LABELS,
  SEASON_LABELS,
  COMPANION_LABELS,
  BUDGET_LABELS,
  MONTH_LABELS
};

export const DESTINATIONS = [
  ...VN_NORTH_CENTRAL,
  ...VN_EXPANSION,
  ...VN_SOUTH_ISLANDS,
  ...INTL_ASIA,
  ...INTL_WORLD
].map((dest) => ({
  ...dest,
  image: `assets/images/${dest.id}.jpg`
}));
