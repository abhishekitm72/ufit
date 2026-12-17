/** 'full_body' → 'Full body' */
export const humanize = (value) =>
  value ? value.replaceAll('_', ' ').replace(/^\w/, (char) => char.toUpperCase()) : '';

/** ['a', 'b'] → [{ value: 'a', label: 'A' }, …] for selects and checkbox groups. */
export const toOptions = (values, toLabel = humanize) =>
  values.map((value) => ({ value, label: toLabel(value) }));

export const firstName = (fullName = '') => fullName.trim().split(/\s+/)[0] ?? '';
