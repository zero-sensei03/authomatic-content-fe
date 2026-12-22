
export const formatCredit = (value: number): string => {
  if (!Number.isFinite(value)) return '0';

  const units = [
    { value: 1e12, suffix: 'T' }, // Triliun
    { value: 1e9, suffix: 'B' },  // Miliar
    { value: 1e6, suffix: 'M' },  // Juta
    { value: 1e3, suffix: 'K' },  // Ribu
  ];

  for (const unit of units) {
    if (Math.abs(value) >= unit.value) {
      return `${(value / unit.value).toFixed(1).replace(/\.0$/, '')}${unit.suffix}`;
    }
  }

  return value.toLocaleString('id-ID');
};
