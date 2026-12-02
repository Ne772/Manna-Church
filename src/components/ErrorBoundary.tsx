import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || '예기치 않은 오류가 발생했습니다.',
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      let friendlyMessage = '화면을 불러오는 중 문제가 발생했습니다.';
      try {
        const parsed = JSON.parse(this.state.errorMessage);
        if (parsed && parsed.operationType) {
          friendlyMessage = `데이터 처리 중 권한 또는 연결 문제가 발생했습니다. (${parsed.operationType}: ${parsed.path || 'unknown'})`;
        }
      } catch {
        friendlyMessage = this.state.errorMessage;
      }

      return (
        <div className="min-h-screen bg-[#FAF8F4] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#E2DACB] rounded-xl p-8 text-center">
            <p className="text-sm font-medium text-[#6D4C3D] mb-2">Manna Church 안내</p>
            <h1 className="text-2xl font-semibold text-[#1F2421] mb-4">
              잠시 문제가 발생했습니다
            </h1>
            <p className="text-sm text-[#575B56] leading-relaxed mb-6">{friendlyMessage}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 bg-[#1D4B38] text-[#FAF8F4] text-sm font-medium rounded-lg hover:bg-[#163A2B] transition-colors"
            >
              페이지 새로고침
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
