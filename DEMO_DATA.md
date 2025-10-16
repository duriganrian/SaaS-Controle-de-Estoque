# Dados de Demonstração - StockFlow

## Credenciais de Teste

Você pode criar uma conta de teste usando qualquer email e senha com no mínimo 6 caracteres.

Exemplo:
- **Email**: demo@stockflow.com
- **Senha**: demo123
- **Nome**: Usuário Demo

## Fornecedores de Exemplo

### 1. Fornecedor A - Eletrônicos
- **Nome**: Tech Supply Brasil
- **CNPJ**: 12.345.678/0001-90
- **Email**: contato@techsupply.com.br
- **Telefone**: (11) 3333-4444
- **Endereço**: Av. Paulista, 1000 - São Paulo, SP

### 2. Fornecedor B - Alimentos
- **Nome**: Distribuidora Alimentícia Sul
- **CNPJ**: 98.765.432/0001-10
- **Email**: vendas@alimentos.com.br
- **Telefone**: (51) 2222-5555
- **Endereço**: Rua das Flores, 200 - Porto Alegre, RS

### 3. Fornecedor C - Materiais de Escritório
- **Nome**: Papelaria Central
- **CNPJ**: 11.222.333/0001-44
- **Email**: comercial@papelaria.com.br
- **Telefone**: (21) 4444-6666
- **Endereço**: Rua do Comércio, 500 - Rio de Janeiro, RJ

## Produtos de Exemplo

### Categoria: Eletrônicos

**1. Mouse Sem Fio Logitech**
- SKU: MOUSE-001
- Categoria: Eletrônicos
- Custo: R$ 45,00
- Venda: R$ 89,90
- Estoque Atual: 25
- Estoque Mínimo: 10
- Código de Barras: 7891234567890

**2. Teclado Mecânico RGB**
- SKU: TEC-002
- Categoria: Eletrônicos
- Custo: R$ 180,00
- Venda: R$ 299,90
- Estoque Atual: 15
- Estoque Mínimo: 5
- Código de Barras: 7891234567891

**3. Fone de Ouvido Bluetooth**
- SKU: FONE-003
- Categoria: Eletrônicos
- Custo: R$ 65,00
- Venda: R$ 129,90
- Estoque Atual: 8
- Estoque Mínimo: 10
- Código de Barras: 7891234567892

### Categoria: Alimentos

**4. Café Premium 500g**
- SKU: CAFE-001
- Categoria: Alimentos
- Custo: R$ 15,00
- Venda: R$ 28,50
- Estoque Atual: 50
- Estoque Mínimo: 20
- Código de Barras: 7891234567893

**5. Biscoito Integral 200g**
- SKU: BISC-002
- Categoria: Alimentos
- Custo: R$ 3,50
- Venda: R$ 7,90
- Estoque Atual: 3
- Estoque Mínimo: 15
- Código de Barras: 7891234567894

### Categoria: Escritório

**6. Caneta Esferográfica Azul (Caixa c/ 50)**
- SKU: CAN-001
- Categoria: Escritório
- Custo: R$ 25,00
- Venda: R$ 49,90
- Estoque Atual: 40
- Estoque Mínimo: 10
- Código de Barras: 7891234567895

**7. Papel A4 Resma 500 folhas**
- SKU: PAP-002
- Categoria: Escritório
- Custo: R$ 18,00
- Venda: R$ 32,90
- Estoque Atual: 60
- Estoque Mínimo: 20
- Código de Barras: 7891234567896

## Exemplos de Movimentações

### Entradas (Compras)

1. **Mouse Sem Fio Logitech**
   - Tipo: Entrada
   - Quantidade: 30
   - Valor Unitário: R$ 45,00
   - Observações: Compra do fornecedor Tech Supply

2. **Café Premium 500g**
   - Tipo: Entrada
   - Quantidade: 100
   - Valor Unitário: R$ 15,00
   - Observações: Reabastecimento mensal

### Saídas (Vendas)

1. **Fone de Ouvido Bluetooth**
   - Tipo: Saída
   - Quantidade: 5
   - Valor Unitário: R$ 129,90
   - Observações: Venda realizada no site

2. **Biscoito Integral 200g**
   - Tipo: Saída
   - Quantidade: 12
   - Valor Unitário: R$ 7,90
   - Observações: Venda para loja física

### Ajustes de Inventário

1. **Teclado Mecânico RGB**
   - Tipo: Ajuste
   - Quantidade: -2
   - Valor Unitário: R$ 299,90
   - Observações: Correção de inventário - produtos danificados

## Como Testar

### 1. Fluxo Completo

1. **Criar Conta**
   - Acesse a página de cadastro
   - Preencha os dados
   - Faça login

2. **Cadastrar Fornecedores**
   - Navegue até "Fornecedores"
   - Adicione os 3 fornecedores de exemplo

3. **Cadastrar Produtos**
   - Navegue até "Produtos"
   - Adicione os 7 produtos de exemplo
   - Note que alguns já terão alertas de estoque baixo

4. **Registrar Movimentações**
   - Navegue até "Movimentações"
   - Registre algumas entradas e saídas
   - Observe a atualização automática do estoque

5. **Visualizar Dashboard**
   - Volte ao Dashboard
   - Veja as métricas atualizadas
   - Produtos com estoque baixo aparecerão destacados

6. **Consultar Relatórios**
   - Navegue até "Relatórios"
   - Veja a Curva ABC (baseada em vendas)
   - Consulte o inventário completo com valores

### 2. Teste de Funcionalidades

#### Busca de Produtos
- Digite "mouse" na busca
- Digite "CAFE" na busca
- Digite "TEC-002" (SKU) na busca

#### Alertas de Estoque Baixo
- Produtos com estoque <= estoque mínimo aparecerão em vermelho
- Dashboard mostrará alertas

#### Edição
- Edite um produto
- Edite um fornecedor
- Veja as alterações refletidas imediatamente

#### Exclusão
- Exclua um produto que não tenha movimentações
- Confirme a ação

### 3. Teste de Segurança

- Faça logout
- Tente acessar URLs diretas (será redirecionado para login)
- Faça login novamente
- Seus dados estarão preservados

## Insights Esperados

Com os dados de exemplo acima, você deverá ver:

- **Dashboard**
  - 7 produtos cadastrados
  - 2 produtos com estoque baixo (Fone de Ouvido e Biscoito Integral)
  - Valor total em estoque: ~R$ 8.000,00

- **Curva ABC**
  - Produtos mais vendidos aparecerão na Classe A
  - Distribuição automática entre classes A, B e C

- **Relatórios**
  - Visão clara de onde está concentrado seu investimento
  - Identificação de produtos que precisam reposição

## Dicas de Uso

1. **Mantenha o estoque mínimo configurado** - Isso garante que você sempre receberá alertas antes de ficar sem produtos

2. **Use as observações nas movimentações** - Ajuda a manter um histórico claro do que aconteceu

3. **Cadastre todos os fornecedores** - Facilita a reposição quando necessário

4. **Consulte os relatórios regularmente** - A Curva ABC ajuda a identificar seus produtos mais importantes

5. **Faça inventários periódicos** - Use o tipo "Ajuste" para corrigir divergências
