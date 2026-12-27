import { isComKey, isPriKey } from "@fjell/types";

const key = {
  kt: "entry", pk: 0,
  loc: [{ kt: "account", lk: "A" }]
};
console.log(isComKey(key), isPriKey(key));
