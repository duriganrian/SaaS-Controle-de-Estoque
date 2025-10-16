# StockFlow - Sistema de Controle de Estoque

Um SaaS moderno e eficiente para controle de estoque, desenvolvido com React, TypeScript, Tailwind CSS e Supabase.

## 🚀 Funcionalidades

### Módulos Principais

#### 📊 Dashboard
- Visão geral com métricas em tempo real
- Total de produtos cadastrados
- Valor total em estoque
- Alertas de estoque baixo
- Movimentações recentes (últimos 7 dias)
- Lista de produtos com estoque crítico

#### 📦 Gestão de Produtos
- CRUD completo de produtos
- Busca em tempo real por nome, SKU ou categoria
- Campos: SKU, nome, descrição, categoria, preço de custo, preço de venda, estoque atual, estoque mínimo, código de barras
- Alertas visuais para produtos com estoque baixo
- Interface intuitiva com modais para criação/edição

#### 🚚 Gestão de Fornecedores
- Cadastro completo de fornecedores
- Informações: nome, CNPJ, email, telefone, endereço, observações
- Cards visuais com informações organizadas
- Busca por nome, CNPJ ou email

#### 📈 Movimentações de Estoque
- Registro de entradas (compras/reabastecimento)
- Registro de saídas (vendas/consumo)
- Ajustes de inventário
- Histórico completo com data/hora
- Atualização automática do estoque
- Cálculo automático de valores totais

#### 📊 Relatórios Inteligentes

**Curva ABC**
- Classificação automática de produtos em classes A, B e C
- Classe A: 80% das vendas (produtos críticos)
- Classe B: 15% das vendas (produtos importantes)
- Classe C: 5% das vendas (produtos secundários)
- Visualização por quantidade vendida

**Inventário**
- Lista completa de produtos em estoque
- Valor total do inventário
- Quantidade total de itens
- Valor individual por produto

## 🛠️ Tecnologias

- **Frontend**: React 18 + TypeScript
- **Estilização**: Tailwind CSS
- **Roteamento**: React Router DOM
- **Backend**: Supabase (PostgreSQL)
- **Autenticação**: Supabase Auth (email/senha)
- **Ícones**: Lucide React
- **Build**: Vite

## 🔒 Segurança

- Row Level Security (RLS) em todas as tabelas
- Autenticação segura com Supabase
- Políticas restritivas por usuário
- Dados isolados por conta
- Validações client-side e server-side

## 📦 Estrutura do Banco de Dados

### Tabelas

**profiles**
- Perfil do usuário
- Sincronizado com Supabase Auth

**products**
- Catálogo completo de produtos
- Controle de estoque em tempo real
- Preços de custo e venda
- Estoque mínimo configurável

**suppliers**
- Dados dos fornecedores
- Informações de contato completas

**stock_movements**
- Histórico completo de movimentações
- Tipos: entrada, saída, ajuste
- Audit trail automático
- Trigger para atualização automática de estoque

## 🎨 Design

- Interface moderna e limpa
- Tema azul profissional com gradientes
- Micro-interações e animações sutis
- Totalmente responsivo (mobile-first)
- Feedback visual em todas as ações
- Estados de loading e erro tratados

## 🚀 Como Usar

### Primeiro Acesso

1. Acesse a aplicação
2. Clique em "Criar conta"
3. Preencha: nome completo, email e senha
4. Faça login com suas credenciais

### Fluxo Recomendado

1. **Cadastre fornecedores** (opcional)
2. **Adicione produtos** ao catálogo
3. **Registre movimentações** de entrada/saída
4. **Acompanhe no dashboard** as métricas em tempo real
5. **Consulte relatórios** para insights

## 📱 Recursos da Interface

### Dashboard
- Cards com métricas principais
- Alertas visuais para estoque baixo
- Atualização em tempo real

### Produtos
- Tabela completa com todos os dados
- Busca instantânea
- Badges coloridos para status de estoque
- Modal responsivo para CRUD

### Fornecedores
- Cards visuais organizados
- Grid responsivo
- Informações completas

### Movimentações
- Histórico detalhado em tabela
- Ícones e cores por tipo de movimentação
- Cálculo automático de totais

### Relatórios
- Tabs para alternar entre visualizações
- Curva ABC com classificação automática
- Inventário com valores totalizados

## 🔑 Variáveis de Ambiente

As credenciais do Supabase já estão configuradas no arquivo `.env`:

```
VITE_SUPABASE_URL=https://noiwprspszoxhszexfys.supabase.co
VITE_SUPABASE_ANON_KEY=...
```

## 🎯 Próximos Passos Sugeridos

### Funcionalidades Futuras

1. **Integrações**
   - Marketplaces (Mercado Livre, Shopee)
   - Plataformas de e-commerce (Nuvemshop, VTEX)
   - Emissor de notas fiscais

2. **Funcionalidades Avançadas**
   - Multi-depósito
   - Controle de lote e validade
   - Previsão de demanda com IA
   - Relatórios em PDF/Excel
   - Gráficos interativos

3. **Mobile**
   - App nativo React Native
   - Leitor de código de barras
   - Contagem de inventário offline

4. **Gestão**
   - Módulo financeiro
   - Controle de vendas completo
   - Comissões de vendedores
   - Múltiplos usuários e permissões

## 💡 Diferenciais

- ✅ 100% Gratuito (MVP)
- ✅ Interface moderna e intuitiva
- ✅ Sem necessidade de instalação
- ✅ Acesso de qualquer lugar
- ✅ Dados seguros na nuvem
- ✅ Backup automático
- ✅ Atualizações em tempo real

## 📄 Licença

Este projeto foi desenvolvido como MVP para validação de mercado.

---

**StockFlow** - Controle de Estoque Simples e Eficiente
