export const lights = {
  morning: { key: 0xffdfb7, rim: 0xffb382, fill: 0xffebdc, metal: 0xffddb5, x: -6, y: 3, strength: 3.1 },
  day:     { key: 0xfff5ef, rim: 0xffc8d6, fill: 0xdee7ff, metal: 0xe4e6ef, x: -4, y: 5, strength: 2.8 },
  evening: { key: 0xffc6ab, rim: 0xff7792, fill: 0xc2cbff, metal: 0xffb2a9, x: 5, y: 2, strength: 2.9 },
  night:   { key: 0xc1d7ff, rim: 0x82b6ff, fill: 0xc1caff, metal: 0x99bcff, x: 4, y: 5, strength: 2.3 },
};

export type Phase = keyof typeof lights;

export function malaysianLight(hour: number): Phase {
  if (hour < 6 || hour >= 20) return "night";
  if (hour < 11) return "morning";
  if (hour < 17) return "day";
  return "evening";
}
