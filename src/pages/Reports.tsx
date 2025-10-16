import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { BarChart3, Package, TrendingUp, Download } from 'lucide-react';

interface ProductWithSales {
  id: string;
  name: string;
  sku: string;
  current_stock: number;
  sale_price: number;
  total_sales: number;
  stock_value: number;
  classification: 'A' | 'B' | 'C';
}

export function Reports() {
  const [products, setProducts] = useState<ProductWithSales[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'abc' | 'inventory'>('abc');

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const { data: productsData } = await supabase
        .from('products')
        .select('*')
        .order('sale_price', { ascending: false });

      const { data: movementsData } = await supabase
        .from('stock_movements')
        .select('product_id, quantity, movement_type')
        .eq('movement_type', 'saida');

      if (productsData) {
        const salesByProduct: Record<string, number> = {};
        movementsData?.forEach((m) => {
          salesByProduct[m.product_id] = (salesByProduct[m.product_id] || 0) + m.quantity;
        });

        const productsWithSales = productsData.map((p) => ({
          ...p,
          total_sales: salesByProduct[p.id] || 0,
          stock_value: p.current_stock * p.sale_price,
        }));

        const sortedProducts = [...productsWithSales].sort(
          (a, b) => b.total_sales - a.total_sales
        );

        const totalSales = sortedProducts.reduce((sum, p) => sum + p.total_sales, 0);
        let cumulativePercentage = 0;

        const classified = sortedProducts.map((p) => {
          const percentage = totalSales > 0 ? (p.total_sales / totalSales) * 100 : 0;
          cumulativePercentage += percentage;

          let classification: 'A' | 'B' | 'C';
          if (cumulativePercentage <= 80) {
            classification = 'A';
          } else if (cumulativePercentage <= 95) {
            classification = 'B';
          } else {
            classification = 'C';
          }

          return { ...p, classification };
        });

        setProducts(classified);
      }
    } catch (error) {
      console.error('Error loading reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const getClassificationColor = (classification: string) => {
    switch (classification) {
      case 'A':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'B':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'C':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const classA = products.filter((p) => p.classification === 'A');
  const classB = products.filter((p) => p.classification === 'B');
  const classC = products.filter((p) => p.classification === 'C');

  const totalValue = products.reduce((sum, p) => sum + p.stock_value, 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Relatórios</h1>
          <p className="text-gray-600 mt-1">Análises e insights do seu estoque</p>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-gray-700 to-gray-800 text-white px-6 py-3 rounded-lg font-medium hover:from-gray-800 hover:to-gray-900 transition-all">
          <Download className="w-5 h-5" />
          Exportar
        </button>
      </div>

      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setActiveTab('abc')}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
            activeTab === 'abc'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          <TrendingUp className="w-5 h-5" />
          Curva ABC
        </button>
        <button
          onClick={() => setActiveTab('inventory')}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
            activeTab === 'inventory'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          <Package className="w-5 h-5" />
          Inventário
        </button>
      </div>

      {activeTab === 'abc' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border-2 border-green-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-green-600" />
                </div>
                <span className="text-3xl font-bold text-green-600">A</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Classe A</h3>
              <p className="text-gray-600 text-sm mb-4">80% das vendas</p>
              <p className="text-2xl font-bold text-gray-900">{classA.length} produtos</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border-2 border-yellow-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-yellow-600" />
                </div>
                <span className="text-3xl font-bold text-yellow-600">B</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Classe B</h3>
              <p className="text-gray-600 text-sm mb-4">15% das vendas</p>
              <p className="text-2xl font-bold text-gray-900">{classB.length} produtos</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border-2 border-red-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-red-600" />
                </div>
                <span className="text-3xl font-bold text-red-600">C</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Classe C</h3>
              <p className="text-gray-600 text-sm mb-4">5% das vendas</p>
              <p className="text-2xl font-bold text-gray-900">{classC.length} produtos</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Análise Completa</h2>
              <p className="text-gray-600 text-sm mt-1">
                Classificação baseada no volume de vendas
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Classe
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      SKU
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Produto
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Vendas
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Estoque
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold border ${getClassificationColor(
                            product.classification
                          )}`}
                        >
                          {product.classification}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-mono text-sm text-gray-900">{product.sku}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-gray-900">{product.name}</div>
                      </td>
                      <td className="px-6 py-4 text-right font-semibold text-gray-900">
                        {product.total_sales} un.
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
                            product.current_stock <= 0
                              ? 'bg-red-100 text-red-800'
                              : 'bg-green-100 text-green-800'
                          }`}
                        >
                          {product.current_stock}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {activeTab === 'inventory' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">Total de Itens</h3>
              <p className="text-3xl font-bold text-gray-900">
                {products.reduce((sum, p) => sum + p.current_stock, 0)}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">Valor Total</h3>
              <p className="text-3xl font-bold text-gray-900">
                {new Intl.NumberFormat('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 0,
                }).format(totalValue)}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Package className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">Produtos</h3>
              <p className="text-3xl font-bold text-gray-900">{products.length}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Inventário Completo</h2>
              <p className="text-gray-600 text-sm mt-1">
                Visão detalhada de todos os produtos em estoque
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      SKU
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Produto
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Quantidade
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Preço Unit.
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Valor Total
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-mono text-sm text-gray-900">{product.sku}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-gray-900">{product.name}</div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
                            product.current_stock <= 0
                              ? 'bg-red-100 text-red-800'
                              : 'bg-green-100 text-green-800'
                          }`}
                        >
                          {product.current_stock}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right text-gray-900">
                        {new Intl.NumberFormat('pt-BR', {
                          style: 'currency',
                          currency: 'BRL',
                        }).format(product.sale_price)}
                      </td>
                      <td className="px-6 py-4 text-right font-semibold text-gray-900">
                        {new Intl.NumberFormat('pt-BR', {
                          style: 'currency',
                          currency: 'BRL',
                        }).format(product.stock_value)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
