import { Component, type ErrorInfo, type ReactNode } from 'react';
import Card from './Card';
import styles from './ErrorBoundary.module.css';

interface ErrorBoundaryProps {
  message?: string;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      const subtext = this.props.message ?? 'Please refresh your screen.';
      return (
        <div className={styles.wrapper}>
          <Card variant="outlined" padding={32}>
            <div className={styles.content}>
              <h2 className={styles.title}>Something went wrong.</h2>
              <p className={styles.message}>{subtext}</p>
            </div>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}
