# Contract Generator Web

Interface web para o sistema de geração e gerenciamento de contratos com assinatura digital.

## Tecnologias Utilizadas

### Core
- **React 18.3.1** - Biblioteca principal para interface
- **TypeScript 4.9.5** - Tipagem estática
- **React Router DOM 6.30.1** - Roteamento SPA

### UI/UX
- **Material-UI (MUI) 7.3.2** - Biblioteca de componentes
- **@mui/icons-material 7.3.2** - Ícones Material Design
- **@emotion/react & @emotion/styled** - CSS-in-JS styling

### Formulários e Validação
- **React Hook Form 7.62.0** - Gerenciamento de formulários
- **Yup 1.7.0** - Esquemas de validação
- **@hookform/resolvers 5.2.1** - Integração RHF + Yup

### HTTP e API
- **Axios 1.11.0** - Cliente HTTP para comunicação com API


## Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
├── pages/               # Páginas da aplicação
├── contexts/            # Contextos da aplicação
├── hooks/               # Hooks customizados
├── types/               # Definições TypeScript
├── utils/               # Utilitários e helpers
├── api/                 # Rotas da api
├── styles/              # Estilos globais
└── App.tsx              # Componente principal
```

## Principais Funcionalidades

### 1. Gerenciamento de Contratos
- **Criação**: Formulário para novos contratos com validação completa
- **Listagem**: Tabela paginada com filtros e ordenação
- **Visualização**: Detalhes completos do contrato

### 2. Integração Assinafy
- **Status de assinatura**: Sincronização manual
- **Atualização dos indicadores**: Status das assinaturas
- **Criação de contrato**: Formulário para envio de informações

### 3. Interface Responsiva
- **Design Mobile-first**: Adaptável a todos os dispositivos
- **Material Design**: Interface moderna e intuitiva


**Validações:**
- Campos obrigatórios
- Formatos de email, CPF/CNPJ
- Valores monetários
- Datas válidas



## Configuração de Desenvolvimento

### Scripts Disponíveis
```bash
npm start          # Servidor de desenvolvimento
npm run build      # Build para produção  
```

### Variáveis de Ambiente
```bash
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_ENVIRONMENT=development
```

### Validação com Yup
```typescript
const contractSchema = yup.object({
  contractorFullName: yup.string().required('Nome é obrigatório'),
  contractorEmail: yup.string().email('Email inválido').required(),
  contractValue: yup.number().positive('Valor deve ser positivo'),
  // ...
});
```



## Deploy

### Build de Produção
```bash
npm run build
# Gera pasta 'build' com arquivos otimizados
```