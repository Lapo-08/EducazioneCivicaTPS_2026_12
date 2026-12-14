/** Italian number format for the lab readouts: decimal comma and a real minus sign. */
export const fmt = (v: number, d = 2) => {
  const s = Math.abs(v).toFixed(d).replace(".", ",");
  return v < 0 && Number(s.replace(",", ".")) !== 0 ? `−${s}` : s;
};
