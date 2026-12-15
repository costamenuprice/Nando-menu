import type { ItemCopy } from './types';
import { CHICKEN_COPY } from './chicken';
import { BURGER_COPY } from './burgers';
import { SALAD_COPY } from './salads';
import { PLATTER_COPY } from './platters';
import { VEGGIE_COPY } from './veggie';
import { KIDS_COPY } from './kids';
import { SNACK_COPY } from './snacks';
import { STARTER_COPY } from './starters';
import { SIDE_COPY } from './sides';
import { DESSERT_COPY } from './desserts';
import { DIPS_COPY } from './dips';
import { DRINK_COPY } from './drinks';
import { ALCOHOL_COPY } from './alcohol';

export type { ItemCopy, ItemCopySection, ItemCopyFaq, ItemCopyTable } from './types';

export const ITEM_COPY: Record<string, ItemCopy> = {
  ...CHICKEN_COPY,
  ...BURGER_COPY,
  ...SALAD_COPY,
  ...PLATTER_COPY,
  ...VEGGIE_COPY,
  ...KIDS_COPY,
  ...SNACK_COPY,
  ...STARTER_COPY,
  ...SIDE_COPY,
  ...DESSERT_COPY,
  ...DIPS_COPY,
  ...DRINK_COPY,
  ...ALCOHOL_COPY,
};
