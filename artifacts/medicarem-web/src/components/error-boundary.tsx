import {
  Component,
  type ComponentType,
  type ErrorInfo,
  type ReactNode,
} from 'react';

export interface ErrorFallbackProps {
  error: Error;
  resetError: () => void;
}

interface ErrorBoundaryProps {
  children: ReactNode;
  FallbackComponent?: ComponentType<ErrorFallbackProps>;
  /** Changing this clears a caught error. Pass the route to recover on navigation. */
  resetKey?: unknown;
}

interface ErrorBoundaryState {
  error: Error | null;
}

function toError(value: unknown): Error {
  if (value instanceof Error) {
    return value;
  }
  if (typeof value === 'string') {
    return new Error(value);
  }
  try {
    return new Error(JSON.stringify(value));
  } catch {
    return new Error(String(value));
  }
}

function DefaultFallback({ error, resetError }: ErrorFallbackProps) {
  return (
    <main
      lang="es"
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '24px',
        background: '#f7f5ed',
        color: '#213d39',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <section style={{ width: 'min(100%, 480px)', textAlign: 'center' }}>
        <img
          src="/logo.svg"
          alt="MEDICAREM"
          width="56"
          height="56"
          style={{ margin: '0 auto 20px', display: 'block' }}
        />
        <h1 style={{ margin: '0 0 12px', fontSize: '1.6rem' }}>
          No pudimos cargar MEDICAREM
        </h1>
        <p style={{ margin: '0 0 22px', lineHeight: 1.6, color: '#53655f' }}>
          Ocurrió un problema inesperado. Puedes volver a intentarlo.
        </p>
        {import.meta.env.DEV ? (
          <pre
            style={{
              overflowX: 'auto',
              padding: '12px',
              borderRadius: '8px',
              background: '#eeeae0',
              textAlign: 'left',
              fontSize: '0.75rem',
            }}
          >
            {error.message || String(error)}
          </pre>
        ) : null}
        <button
          type="button"
          onClick={resetError}
          style={{
            minHeight: '44px',
            padding: '10px 18px',
            border: 0,
            borderRadius: '12px',
            background: '#326d64',
            color: '#fffdf6',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Volver a intentarlo
        </button>
      </section>
    </main>
  );
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return { error: toError(error) };
  }

  componentDidCatch(error: unknown, info: ErrorInfo): void {
    console.error(
      'ErrorBoundary caught an error:',
      toError(error),
      info.componentStack,
    );
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    if (
      this.state.error !== null &&
      prevProps.resetKey !== this.props.resetKey
    ) {
      this.resetError();
    }
  }

  resetError = (): void => {
    this.setState({ error: null });
  };

  render(): ReactNode {
    const { error } = this.state;
    if (error === null) {
      return this.props.children;
    }
    const Fallback = this.props.FallbackComponent ?? DefaultFallback;
    return <Fallback error={error} resetError={this.resetError} />;
  }
}
