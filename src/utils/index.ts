import { create } from "zustand";

export function array_alloc(n: number) {
  return Array(n).fill(1);
}

export function max_100_color(a: number, b: number, c: number, w: number = 0) {
  const m = Math.max(a, b, c) + w;
  return [a / m, b / m, c / m];
}

export function simplified_ratios(arr: number[]) {
  let limit = Number.MAX_SAFE_INTEGER;
  for (let i = 0; i < arr.length; i++) {
    const num = arr[i];
    if (num != 0 && num < limit) {
      limit = num;
    }
  }
  for (let i = 2; i <= limit; i++) {
    let isDivisible = true;
    for (let j = 0; j < arr.length; j++) {
      if (arr[j] % i != 0) {
        isDivisible = false;
      }
    }
    if (isDivisible) {
      for (let j = 0; j < arr.length; j++) {
        arr[j] /= i;
      }
      i--;
    }
  }
  return arr;
}

type FocusInfo = {
  cyan: number;
  magenta: number;
  yellow: number;
};

export const useFocusInfo = create<FocusInfo>()(() => ({
  cyan: 1,
  magenta: 1,
  yellow: 1,
}));

type Controls = {
  white: number;
  steps: number;
};

export const useControls = create<Controls>()(() => ({
  white: 0,
  steps: 13,
}));
