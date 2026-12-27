import { Component } from 'react';
import { AlertIcon } from '../ui/Icons.jsx';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error, errorInfo) {
    if (typeof console !== 'undefined' && console.error) {
      console.error('ErrorBoundary caught error:', error, errorInfo);
    }
  }

  handleReload = () => {
    this.setState({ hasError: false, errorMessage: '' });
    if (typeof window !== 'undefined') {
      window.location.href = '/';
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="container py-5">
          <div className="mercora-surface p-5 text-center mx-auto mercora-max-520">
            <div className="mb-3 mercora-text-danger">
              <AlertIcon size={36} />
            </div>
            <h1 className="h4 fw-bold mb-2">Something went wrong</h1>
            <p className="text-secondary mb-4">
              {this.state.errorMessage || 'Please reload the page to continue shopping.'}
            </p>
            <button type="button" className="btn-mercora-primary" onClick={this.handleReload}>
              Return to Home
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
