import { useState } from 'react';
import { LoginForm } from '../components/Auth/LoginForm';
import { SignUpForm } from '../components/Auth/SignUpForm';
import { Package } from 'lucide-react';

export function AuthPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
        <div className="hidden md:block">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 bg-white px-4 py-2 rounded-full shadow-sm">
              <Package className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                StockFlow
              </span>
            </div>

            <h1 className="text-5xl font-bold text-gray-900 leading-tight">
              Controle de Estoque
              <span className="block text-blue-600">Simples e Eficiente</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              Gerencie seus produtos, fornecedores e movimentações de estoque em um só lugar.
              Relatórios inteligentes e alertas automáticos.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="text-3xl font-bold text-blue-600 mb-1">100%</div>
                <div className="text-sm text-gray-600">Gratuito</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="text-3xl font-bold text-green-600 mb-1">5min</div>
                <div className="text-sm text-gray-600">Para começar</div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          {mode === 'login' ? (
            <LoginForm onToggleMode={() => setMode('signup')} />
          ) : (
            <SignUpForm onToggleMode={() => setMode('login')} />
          )}
        </div>
      </div>
    </div>
  );
}
