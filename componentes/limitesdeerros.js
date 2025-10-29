import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCw } from "lucide-react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
    
    // Log do erro para o console
    console.error('Error caught by boundary:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4">
          <Card className="bg-zinc-900 border-zinc-800 max-w-md w-full">
            <CardContent className="p-8 text-center">
              <AlertTriangle className="w-16 h-16 text-amber-400 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-white mb-2">Ops! Algo deu errado</h1>
              <p className="text-zinc-400 mb-6">
                ⚠️ Conexão temporariamente indisponível. Tente novamente em alguns instantes.
              </p>
              
              <Button
                onClick={this.handleReload}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-semibold"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Recarregar Página
              </Button>

              {this.props.showDetails && this.state.error && (
                <details className="mt-6 text-left">
                  <summary className="text-zinc-400 text-sm cursor-pointer mb-2">
                    Detalhes do erro (Admin)
                  </summary>
                  <pre className="text-xs text-zinc-500 bg-zinc-800 p-4 rounded-lg overflow-auto max-h-64">
                    {this.state.error.toString()}
                    {this.state.errorInfo?.componentStack}
                  </pre>
                </details>
              )}
            </CardContent>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;