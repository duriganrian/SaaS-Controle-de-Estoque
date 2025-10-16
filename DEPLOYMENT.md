# Guia de Deployment - StockFlow

## 🚀 Opções de Deployment

### 1. Vercel (Recomendado - Mais Fácil)

O Vercel é ideal para projetos React/Vite e oferece deploy gratuito com CI/CD automático.

#### Passos:

1. **Criar conta no Vercel**
   - Acesse https://vercel.com
   - Faça login com GitHub, GitLab ou Email

2. **Conectar Repositório**
   - Clique em "New Project"
   - Importe seu repositório Git
   - Ou faça upload manual dos arquivos

3. **Configurar Variáveis de Ambiente**
   - Na seção "Environment Variables", adicione:
     ```
     VITE_SUPABASE_URL=https://noiwprspszoxhszexfys.supabase.co
     VITE_SUPABASE_ANON_KEY=seu_anon_key_aqui
     ```

4. **Deploy**
   - Clique em "Deploy"
   - Aguarde alguns minutos
   - Seu app estará no ar!

5. **Domínio Customizado (Opcional)**
   - Vá em Settings > Domains
   - Adicione seu domínio personalizado
   - Configure DNS conforme instruções

**Deploy automático**: Cada push para a branch principal fará deploy automático.

---

### 2. Netlify

Outra opção excelente e gratuita, com processo similar ao Vercel.

#### Passos:

1. **Criar conta no Netlify**
   - Acesse https://netlify.com
   - Faça login com GitHub, GitLab ou Email

2. **Novo Site**
   - Clique em "Add new site"
   - Escolha "Import an existing project"
   - Conecte seu repositório Git

3. **Configuração de Build**
   ```
   Build command: npm run build
   Publish directory: dist
   ```

4. **Variáveis de Ambiente**
   - Vá em Site settings > Environment variables
   - Adicione:
     ```
     VITE_SUPABASE_URL
     VITE_SUPABASE_ANON_KEY
     ```

5. **Deploy**
   - Clique em "Deploy site"
   - Pronto!

---

### 3. Railway

Ideal se você quiser mais controle e recursos de backend no futuro.

#### Passos:

1. **Criar conta no Railway**
   - Acesse https://railway.app
   - Faça login com GitHub

2. **Novo Projeto**
   - Clique em "New Project"
   - Selecione "Deploy from GitHub repo"
   - Escolha seu repositório

3. **Configuração**
   - Railway detecta automaticamente projetos Vite
   - Adicione variáveis de ambiente na aba "Variables"

4. **Deploy**
   - Deploy automático após configuração

---

### 4. Render

Opção gratuita com boa performance.

#### Passos:

1. **Criar conta no Render**
   - Acesse https://render.com
   - Faça login com GitHub

2. **Novo Static Site**
   - Clique em "New +"
   - Selecione "Static Site"
   - Conecte seu repositório

3. **Configuração**
   ```
   Build Command: npm install && npm run build
   Publish Directory: dist
   ```

4. **Variáveis de Ambiente**
   - Adicione no painel de configurações

5. **Deploy**
   - Clique em "Create Static Site"

---

## 🔧 Preparação para Production

### Checklist antes do Deploy

- [ ] Todas as variáveis de ambiente configuradas
- [ ] Build local funciona (`npm run build`)
- [ ] Testes passando (`npm run lint`)
- [ ] README atualizado
- [ ] Dados sensíveis não commitados (.env no .gitignore)

### Otimizações Recomendadas

1. **Lazy Loading de Rotas**
   ```typescript
   const Dashboard = lazy(() => import('./pages/Dashboard'));
   ```

2. **Code Splitting**
   - Já configurado pelo Vite automaticamente

3. **Compressão de Imagens**
   - Use formatos WebP quando possível
   - Otimize SVGs

4. **Caching**
   - Configure headers de cache no seu provider
   - Vite já gera hashes nos arquivos

### Monitoramento

Considere adicionar ferramentas de analytics e monitoramento:

- **Google Analytics** - Tráfego e comportamento
- **Sentry** - Monitoramento de erros
- **LogRocket** - Session replay
- **Hotjar** - Heatmaps e feedback

---

## 📊 Supabase em Production

### Configuração do Supabase

1. **Projeto Supabase**
   - Seu projeto já está criado
   - URL: https://noiwprspszoxhszexfys.supabase.co

2. **Segurança**
   - Row Level Security (RLS) já está ativado
   - Políticas configuradas
   - API Keys são seguras para uso client-side

3. **Backup**
   - Supabase faz backup automático diário
   - Configure backups adicionais se necessário

4. **Monitoramento**
   - Acesse o Dashboard do Supabase
   - Monitore uso de API
   - Veja logs de autenticação

### Escalabilidade

O plano gratuito do Supabase inclui:
- 500 MB de armazenamento
- 2 GB de transferência por mês
- 50.000 usuários ativos mensais
- Autenticação ilimitada

Para crescimento:
- Plano Pro: $25/mês
- Plano Team: $599/mês
- Enterprise: Custom

---

## 🌐 Domínio Personalizado

### Configuração de DNS

Após deploy, configure seu domínio:

1. **Compre um domínio**
   - registro.br (Brasil)
   - Namecheap
   - Google Domains

2. **Configure DNS**
   - A Record apontando para IP do provider
   - Ou CNAME para URL fornecida

3. **SSL/HTTPS**
   - Providers geralmente oferecem SSL gratuito
   - Let's Encrypt automático

### Exemplo de Domínio

- Produção: `www.stockflow.com.br`
- Staging: `staging.stockflow.com.br`
- Desenvolvimento: `dev.stockflow.com.br`

---

## 🔄 CI/CD Automatizado

### GitHub Actions (Exemplo)

Crie `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm run lint
      # Deploy específico do provider aqui
```

---

## 📱 Progressive Web App (PWA)

Para transformar em PWA:

1. **Instalar plugin Vite PWA**
   ```bash
   npm install vite-plugin-pwa -D
   ```

2. **Configurar vite.config.ts**
   ```typescript
   import { VitePWA } from 'vite-plugin-pwa'

   export default {
     plugins: [
       VitePWA({
         registerType: 'autoUpdate',
         manifest: {
           name: 'StockFlow',
           short_name: 'StockFlow',
           description: 'Sistema de Controle de Estoque',
           theme_color: '#3B82F6'
         }
       })
     ]
   }
   ```

---

## 🚨 Troubleshooting

### Problema: Página em branco após deploy

**Solução**:
- Verifique se as variáveis de ambiente estão corretas
- Confira o console do navegador para erros
- Verifique se o build local funciona

### Problema: Erro de CORS

**Solução**:
- Verifique configurações do Supabase
- Adicione domínio autorizado no Supabase Dashboard

### Problema: Rotas 404

**Solução**:
- Configure redirecionamento para index.html
- No Vercel/Netlify, isso é automático
- Para outros, adicione `_redirects` ou `vercel.json`

---

## 📞 Suporte

Para questões sobre deployment:
- Supabase: https://supabase.com/docs
- Vercel: https://vercel.com/docs
- Netlify: https://docs.netlify.com

---

**Boa sorte com seu deploy! 🚀**
