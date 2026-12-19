export const formatNumber = (value) =>
  typeof value !== "number" || !Number.isFinite(value)
    ? "Not available"
    : new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(
        value,
      );
