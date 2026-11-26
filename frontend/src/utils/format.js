export const formatNumber = (value) =>
  value == null
    ? "Not available"
    : new Intl.NumberFormat("en-US").format(value);
