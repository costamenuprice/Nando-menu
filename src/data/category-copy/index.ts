import { COPY_A } from './part-a';
import { COPY_B } from './part-b';
import { COPY_C } from './part-c';
import type { CategoryCopy } from './types';

export type { CategoryCopy };
export const CATEGORY_COPY: Record<string, CategoryCopy> = { ...COPY_A, ...COPY_B, ...COPY_C };
