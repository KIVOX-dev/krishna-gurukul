import { Component, type ReactNode } from 'react';

/** Stops one broken page from blanking the whole app. Resets when the route changes (resetKey). */
export class ErrorBoundary extends Component<{ children: ReactNode; resetKey?: string }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  componentDidCatch(error: Error) { console.error('[page error]', error); }
  componentDidUpdate(prev: { resetKey?: string }) { if (this.state.error && prev.resetKey !== this.props.resetKey) this.setState({ error: null }); }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="grid min-h-[60vh] place-items-center p-6 text-center">
        <div className="max-w-md rounded-3xl bg-white p-8 shadow-soft ring-1 ring-sky/10">
          <h1 className="font-display text-2xl font-extrabold text-navy">Something went wrong on this page</h1>
          <p className="mt-2 text-ink/70">Please reload. If it keeps happening, tell the Gurukul office.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button onClick={() => window.location.reload()} className="rounded-full bg-saffron px-6 py-3 font-display font-bold text-white">Reload</button>
            <a href="/" className="rounded-full border-2 border-navy/20 px-6 py-3 font-display font-bold text-navy">Home</a>
          </div>
          <p className="mt-4 break-words text-xs text-ink/40">{this.state.error.message}</p>
        </div>
      </div>
    );
  }
}
