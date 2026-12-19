const assert = require("node:assert/strict");

function diagnostics(report, secrets = []) {
  const redact = (value) => {
    let text = String(value);
    for (const secret of secrets.filter(
      (v) => typeof v === "string" && v.length,
    ))
      text = text.replaceAll(secret, "[REDACTED]");
    text = text.replace(/Bearer\s+[A-Za-z0-9._~-]+/gi, "Bearer [REDACTED]");
    text = text.replace(/(https?:\/\/)[^/@\s]+:[^/@\s]+@/gi, "$1[REDACTED]@");
    return text.slice(0, 2000);
  };
  const safe = (value) => {
    if (value === undefined) return { type: "undefined" };
    if (value === null || typeof value === "boolean") return value;
    if (typeof value === "number")
      return Number.isFinite(value) ? value : { type: String(value) };
    if (typeof value === "string") return redact(value);
    return { type: Array.isArray(value) ? "array" : typeof value };
  };
  function checkpoint(context, expected, actual, operator) {
    report.currentCheck = Object.fromEntries(
      Object.entries(context).map(([key, value]) => [key, safe(value)]),
    );
    Object.assign(report.currentCheck, {
      expected: safe(expected),
      actual: safe(actual),
      operator,
    });
  }
  return {
    equal(actual, expected, context) {
      checkpoint(context, expected, actual, "strictEqual");
      assert.strictEqual(
        actual,
        expected,
        `${context.endpoint}: ${context.entityId ?? ""} ${context.field}`,
      );
    },
    close(actual, expected, context) {
      checkpoint(context, expected, actual, "absolute difference < 1e-9");
      assert.ok(
        Math.abs(actual - expected) < 1e-9,
        `${context.endpoint}: ${context.entityId ?? ""} ${context.field}`,
      );
    },
    error(error) {
      const isAssertion =
        error?.code === "ERR_ASSERTION" || error?.name === "AssertionError";
      const codes = [
        ...new Set(
          `${error?.code} ${error?.cause?.code} ${error?.message}`.match(
            /\b(?:(?:ORA|NJS|DPI)-\d+|EACCES|ECONNREFUSED|ETIMEDOUT|ERR_ASSERTION)\b/g,
          ) || [],
        ),
      ];
      return {
        name: error?.name || "Error",
        codes,
        message: isAssertion
          ? redact(error.message)
          : "Live operation failed; inspect the stage and diagnostic codes. Private connection details are omitted.",
        ...(isAssertion
          ? {
              assertionMessage: redact(error.message),
              expected: report.currentCheck?.expected ?? safe(error.expected),
              actual: report.currentCheck?.actual ?? safe(error.actual),
              operator: report.currentCheck?.operator || error.operator,
              checkpoint: report.currentCheck,
            }
          : {}),
      };
    },
  };
}
module.exports = { diagnostics };
