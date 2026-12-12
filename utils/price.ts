export const parsePrice = (text: string): number =>
  parseFloat(text.replace(/[^0-9.]/g, ''));