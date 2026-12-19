import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error)
      return (
        <main className="max-w-2xl p-10 mx-auto">
          <h1 className="text-headline-lg font-semibold">
            This view could not be loaded
          </h1>
          <p className="my-4">
            Reload to try again. Your saved demo preferences will remain in this
            browser.
          </p>
          <button
            className="rc-button primary"
            onClick={() => window.location.reload()}
          >
            Reload application
          </button>
        </main>
      );
    return this.props.children;
  }
}
