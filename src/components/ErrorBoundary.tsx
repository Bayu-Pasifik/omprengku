import { Component, type ReactNode } from 'react';

interface Props {
  fallback: ReactNode;
  children: ReactNode;
}

/** A failed model download or lost renderer shows the 2D version instead of a blank page. */
export default class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    document.documentElement.classList.remove('is-locked');
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
