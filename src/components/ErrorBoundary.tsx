import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let readable = error.message || 'Ocurrió un error inesperado.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string; operationType?: string };
      if (parsed && parsed.error) {
        readable = `Error de permisos o conexión (${parsed.operationType || 'operación'}): ${parsed.error}`;
      }
    } catch {
      // Keep original message
    }
    return { hasError: true, message: readable };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught error:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, message: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-2xl mx-auto my-12 px-6">
          <div className="bg-white dark:bg-[#13201B] border border-[#DCE3DF] dark:border-[#263B32] rounded-xl p-8 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-[#DC2626] dark:text-[#F87171] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-lg font-bold text-[#14241E] dark:text-[#EDF4F0]">
                  Se interrumpió la vista actual
                </h2>
                <p className="mt-1.5 text-sm text-[#4A5D55] dark:text-[#A5B8B0] leading-relaxed">
                  {this.state.message}
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-[#DCE3DF] dark:border-[#263B32] flex flex-wrap gap-3">
              <button
                type="button"
                onClick={this.handleReset}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#2B7A0B] hover:bg-[#226108] rounded-lg inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Intentar de nuevo
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2 text-sm font-medium text-[#14241E] dark:text-[#EDF4F0] bg-[#EEF2F0] dark:bg-[#1A2B24] hover:bg-[#DCE3DF] dark:hover:bg-[#243B32] rounded-lg cursor-pointer"
              >
                Recargar plataforma
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
