const KEY = "research-companion.react.demo.v1";

export function readDemoState() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

export function persistDemoState(state) {
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({
        auth: state.auth,
        preferences: state.preferences,
        records: state.records,
      }),
    );
  } catch {
    /* A private browser or full storage must not prevent the demo from running. */
  }
}
