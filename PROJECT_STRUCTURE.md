# Estrutura do Projeto - StockFlow

## 📁 Visão Geral

```
stockflow/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── Auth/           # Componentes de autenticação
│   │   ├── Layout/         # Componentes de layout
│   │   ├── Movements/      # Componentes de movimentações
│   │   ├── Products/       # Componentes de produtos
│   │   └── Suppliers/      # Componentes de fornecedores
│   ├── contexts/           # Contextos React
│   ├── hooks/              # Custom hooks
│   ├── lib/                # Bibliotecas e configurações
│   ├── pages/              # Páginas da aplicação
│   ├── App.tsx             # Componente raiz
│   ├── main.tsx            # Entry point
│   └── index.css           # Estilos globais
├── public/                 # Arquivos estáticos
├── dist/                   # Build de produção
├── .env                    # Variáveis de ambiente
├── package.json            # Dependências
├── tsconfig.json           # Configuração TypeScript
├── tailwind.config.js      # Configuração Tailwind
├── vite.config.ts          # Configuração Vite
└── README.md               # Documentação
```

## 📄 Arquivos Principais

### `/src/main.tsx`
Entry point da aplicação. Renderiza o componente App.

### `/src/App.tsx`
- Configuração de rotas (React Router)
- Wrapper do AuthProvider
- Rotas públicas e privadas
- Redirecionamentos baseados em autenticação

### `/src/index.css`
- Estilos globais
- Configuração Tailwind CSS
- Reset CSS

## 🔐 Autenticação

### `/src/contexts/AuthContext.tsx`
- Context Provider para autenticação
- Estado global do usuário
- Funções: signUp, signIn, signOut
- Integração com Supabase Auth

### `/src/hooks/useAuth.ts`
- Custom hook para acessar contexto de auth
- Validação de uso dentro do Provider

### `/src/components/Auth/`
- **LoginForm.tsx**: Formulário de login
- **SignUpForm.tsx**: Formulário de cadastro

## 🎨 Layout

### `/src/components/Layout/`
- **MainLayout.tsx**: Layout principal da aplicação
- **Sidebar.tsx**: Menu lateral com navegação

## 📦 Módulos Principais

### 1. Dashboard (`/src/pages/Dashboard.tsx`)
**Funcionalidades:**
- Exibição de métricas principais
- Cards com KPIs
- Lista de produtos com estoque baixo
- Atualização em tempo real

**Queries:**
- Lista todos os produtos
- Calcula valor total em estoque
- Busca movimentações dos últimos 7 dias

### 2. Produtos (`/src/pages/Products.tsx`)
**Funcionalidades:**
- Listagem de produtos em tabela
- Busca em tempo real
- CRUD completo
- Alertas visuais de estoque

**Componentes:**
- **ProductModal.tsx**: Modal para criar/editar produtos

**Campos:**
- SKU, Nome, Descrição, Categoria
- Preço de custo e venda
- Estoque atual e mínimo
- Código de barras

### 3. Fornecedores (`/src/pages/Suppliers.tsx`)
**Funcionalidades:**
- Cards visuais de fornecedores
- Busca por nome, CNPJ, email
- CRUD completo

**Componentes:**
- **SupplierModal.tsx**: Modal para criar/editar fornecedores

**Campos:**
- Nome, CNPJ, Email, Telefone
- Endereço, Observações

### 4. Movimentações (`/src/pages/Movements.tsx`)
**Funcionalidades:**
- Histórico completo de movimentações
- Registro de entrada/saída/ajuste
- Atualização automática de estoque
- Cálculo automático de valores

**Componentes:**
- **MovementModal.tsx**: Modal para registrar movimentações

**Tipos:**
- **Entrada**: Compras, reabastecimento
- **Saída**: Vendas, consumo
- **Ajuste**: Correções de inventário

### 5. Relatórios (`/src/pages/Reports.tsx`)
**Funcionalidades:**
- Curva ABC automática
- Inventário completo
- Valores totalizados

**Análises:**
- **Classe A**: 80% das vendas
- **Classe B**: 15% das vendas
- **Classe C**: 5% das vendas

## 🗄️ Database

### `/src/lib/supabase.ts`
- Cliente Supabase configurado
- Types TypeScript para todas as tabelas
- Singleton pattern

**Tabelas:**
- **profiles**: Perfis de usuário
- **products**: Catálogo de produtos
- **suppliers**: Fornecedores
- **stock_movements**: Histórico de movimentações

## 🎯 Padrões de Código

### Componentes
```typescript
interface ComponentProps {
  // Props tipadas
}

export function Component({ prop }: ComponentProps) {
  // Estado local
  const [state, setState] = useState();

  // Efeitos
  useEffect(() => {}, []);

  // Handlers
  const handleAction = () => {};

  // Render
  return <div>...</div>;
}
```

### Queries Supabase
```typescript
const { data, error } = await supabase
  .from('table')
  .select('*')
  .eq('column', value);
```

### Mutations
```typescript
const { error } = await supabase
  .from('table')
  .insert([data]);
```

## 🎨 Estilos

### Tailwind Classes Principais
- `bg-gradient-to-r from-blue-500 to-blue-600` - Gradientes
- `rounded-xl` - Bordas arredondadas
- `shadow-lg` - Sombras
- `hover:scale-105` - Micro-interações
- `transition-all` - Transições suaves

### Tema de Cores
- **Azul** (#3B82F6): Primário, ações principais
- **Verde** (#10B981): Sucesso, entradas
- **Vermelho** (#EF4444): Alertas, saídas
- **Roxo** (#8B5CF6): Movimentações
- **Cinza** (#6B7280): Texto, bordas

## 🔒 Segurança

### Row Level Security (RLS)
Todas as tabelas implementam RLS:
```sql
CREATE POLICY "Users can view own data"
  ON table_name FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);
```

### Validações
- Client-side: Formulários React
- Server-side: RLS do Supabase
- Type-safety: TypeScript em toda aplicação

## 📊 Performance

### Otimizações Implementadas
- ✅ Code splitting automático (Vite)
- ✅ Lazy loading de rotas (potencial)
- ✅ Debounce em buscas (potencial)
- ✅ Memoização de cálculos (potencial)
- ✅ Compressão de assets (Vite)
- ✅ Cache de queries (potencial com React Query)

## 🧪 Testes

### Estrutura Recomendada
```
src/
├── __tests__/
│   ├── components/
│   ├── pages/
│   └── utils/
```

### Ferramentas Sugeridas
- **Vitest**: Testes unitários
- **React Testing Library**: Testes de componentes
- **Playwright**: Testes E2E

## 📦 Dependencies

### Principais
- `react`: ^18.3.1
- `react-router-dom`: ^6.x
- `@supabase/supabase-js`: ^2.57.4
- `tailwindcss`: ^3.4.1
- `lucide-react`: ^0.344.0

### Dev Dependencies
- `typescript`: ^5.5.3
- `vite`: ^5.4.2
- `eslint`: ^9.9.1

## 🚀 Scripts

```json
{
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "lint": "eslint .",
  "typecheck": "tsc --noEmit"
}
```

## 📝 Convenções

### Nomenclatura
- **Componentes**: PascalCase (ProductModal.tsx)
- **Hooks**: camelCase com prefixo 'use' (useAuth.ts)
- **Funções**: camelCase (loadProducts)
- **Constantes**: UPPER_CASE (MAX_ITEMS)

### Organização de Imports
1. Bibliotecas externas (React, etc)
2. Bibliotecas internas (@/)
3. Componentes
4. Hooks
5. Utils
6. Types
7. Estilos

### Estrutura de Arquivo
1. Imports
2. Types/Interfaces
3. Componente
4. Export

## 🔄 Fluxo de Dados

```
User Action
    ↓
Event Handler
    ↓
Supabase Query/Mutation
    ↓
Database (PostgreSQL)
    ↓
RLS Validation
    ↓
Response
    ↓
State Update
    ↓
Re-render
```

## 🎯 Próximas Melhorias Sugeridas

### Curto Prazo
- [ ] Implementar React Query para cache
- [ ] Adicionar testes unitários
- [ ] Implementar paginação nas listas
- [ ] Adicionar filtros avançados

### Médio Prazo
- [ ] Sistema de notificações
- [ ] Export de relatórios (PDF/Excel)
- [ ] Gráficos interativos
- [ ] Dashboard personalizável

### Longo Prazo
- [ ] App mobile (React Native)
- [ ] Integrações com marketplaces
- [ ] Sistema multi-tenant
- [ ] API pública

---

**Última atualização**: 2025-10-16
