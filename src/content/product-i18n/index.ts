import type { ProductTexts } from "./types";
import { ar1 } from "./ar-1";
import { ar2 } from "./ar-2";
import { ar3 } from "./ar-3";
import { ar4 } from "./ar-4";
import { tr1 } from "./tr-1";
import { tr2 } from "./tr-2";
import { tr3 } from "./tr-3";
import { tr4 } from "./tr-4";

export const productsArText: ProductTexts = { ...ar1, ...ar2, ...ar3, ...ar4 };
export const productsTrText: ProductTexts = { ...tr1, ...tr2, ...tr3, ...tr4 };
