import * as yup from 'yup';

// Funções de máscara
export const maskCpfCnpj = (value: string): string => {
  if (!value) return value;
  
  const numericValue = value.replace(/\D/g, '');
  
  if (numericValue.length <= 11) {
    // Máscara CPF: 000.000.000-00
    return numericValue
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})/, '$1-$2')
      .replace(/(-\d{2})\d+?$/, '$1');
  } else {
    // Máscara CNPJ: 00.000.000/0000-00
    return numericValue
      .replace(/(\d{2})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1/$2')
      .replace(/(\d{4})(\d{1,2})/, '$1-$2')
      .replace(/(-\d{2})\d+?$/, '$1');
  }
};

export const maskPhone = (value: string): string => {
  if (!value) return value;
  
  const numericValue = value.replace(/\D/g, '');
  
  if (numericValue.length <= 10) {
    // Telefone fixo: (00) 0000-0000
    return numericValue
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{4})(\d{1,4})/, '$1-$2')
      .replace(/(-\d{4})\d+?$/, '$1');
  } else {
    // Celular: (00) 00000-0000
    return numericValue
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{5})(\d{1,4})/, '$1-$2')
      .replace(/(-\d{4})\d+?$/, '$1');
  }
};

export const maskCurrency = (value: string): string => {
  if (!value) return '';
  
  // Remove tudo exceto dígitos
  const numericValue = value.replace(/\D/g, '');
  
  if (!numericValue) return '0,00';
  
  // Converte para número e formata como moeda
  const numberValue = parseFloat(numericValue) / 100;
  
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numberValue);
};

// Adiciona função para formatar número para currency (para exibição)
export const formatCurrencyFromNumber = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

// Corrige a unmaskCurrency
export const unmaskCurrency = (maskedValue: string): number => {
  if (!maskedValue) return 0;
  
  // Remove caracteres não numéricos exceto vírgula e ponto
  const cleanValue = maskedValue.replace(/[^\d,]/g, '').replace(',', '.');
  return parseFloat(cleanValue) || 0;
};

// Funções de validação
export const isValidCpf = (cpf: string): boolean => {
  const numericCpf = cpf.replace(/\D/g, '');
  
  if (numericCpf.length !== 11 || /^(\d)\1{10}$/.test(numericCpf)) {
    return false;
  }
  
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(numericCpf.charAt(i)) * (10 - i);
  }
  let remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(numericCpf.charAt(9))) return false;
  
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(numericCpf.charAt(i)) * (11 - i);
  }
  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  
  return remainder === parseInt(numericCpf.charAt(10));
};

export const isValidCnpj = (cnpj: string): boolean => {
  const numericCnpj = cnpj.replace(/\D/g, '');
  
  if (numericCnpj.length !== 14 || /^(\d)\1{13}$/.test(numericCnpj)) {
    return false;
  }
  
  const weights1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const weights2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += parseInt(numericCnpj.charAt(i)) * weights1[i];
  }
  let remainder = sum % 11;
  const digit1 = remainder < 2 ? 0 : 11 - remainder;
  
  if (digit1 !== parseInt(numericCnpj.charAt(12))) return false;
  
  sum = 0;
  for (let i = 0; i < 13; i++) {
    sum += parseInt(numericCnpj.charAt(i)) * weights2[i];
  }
  remainder = sum % 11;
  const digit2 = remainder < 2 ? 0 : 11 - remainder;
  
  return digit2 === parseInt(numericCnpj.charAt(13));
};

export const isValidCpfOrCnpj = (value: string): boolean => {
  const numericValue = value.replace(/\D/g, '');
  
  if (numericValue.length === 11) {
    return isValidCpf(value);
  } else if (numericValue.length === 14) {
    return isValidCnpj(value);
  }
  
  return false;
};

// Schema de validação usando Yup
export const contractValidationSchema = yup.object().shape({
  contractorFullName: yup
    .string()
    .required('Nome do contratante é obrigatório')
    .min(3, 'Nome deve ter pelo menos 3 caracteres')
    .matches(/^[a-zA-ZÀ-ÿ\s]+$/, 'Nome deve conter apenas letras'),

  contractorCpfCnpj: yup
    .string()
    .required('CPF/CNPJ do contratante é obrigatório')
    .test('cpf-cnpj-valid', 'CPF/CNPJ inválido', (value: string | undefined) => {
      if (!value) return false;
      return isValidCpfOrCnpj(value);
    }),

  contractorEmail: yup
    .string()
    .required('Email do contratante é obrigatório')
    .email('Email deve ter um formato válido')
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      'Email deve ter um formato válido'
    ),

  contractedFullName: yup
    .string()
    .required('Nome do contratado é obrigatório')
    .min(3, 'Nome deve ter pelo menos 3 caracteres')
    .matches(/^[a-zA-ZÀ-ÿ\s]+$/, 'Nome deve conter apenas letras'),

  contractedCpfCnpj: yup
    .string()
    .required('CPF/CNPJ do contratado é obrigatório')
    .test('cpf-cnpj-valid', 'CPF/CNPJ inválido', (value: string | undefined) => {
      if (!value) return false;
      return isValidCpfOrCnpj(value);
    }),

  contractedEmail: yup
    .string()
    .required('Email do contratado é obrigatório')
    .email('Email deve ter um formato válido')
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      'Email deve ter um formato válido'
    ),

  contractValue: yup
    .number()
    .required('Valor do contrato é obrigatório')
    .min(0.01, 'Valor deve ser maior que zero')
    .typeError('Valor deve ser um número válido'),

  startDate: yup
    .string()
    .required('Data de início é obrigatória')
    .test('valid-date', 'Data inválida', (value: string | undefined) => {
      if (!value) return false;
      const date = new Date(value);
      return date instanceof Date && !isNaN(date.getTime());
    })
    .test('future-date', 'Data deve ser hoje ou no futuro', (value: string | undefined) => {
      if (!value) return false;
      const selectedDate = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selectedDate >= today;
    }),

  termMonths: yup
    .number()
    .required('Prazo é obrigatório')
    .min(1, 'Prazo deve ser de pelo menos 1 mês')
    .max(120, 'Prazo não pode exceder 120 meses')
    .integer('Prazo deve ser um número inteiro')
    .typeError('Prazo deve ser um número válido'),

  cityState: yup
    .string()
    .required('Cidade/Estado é obrigatório')
    .min(3, 'Cidade/Estado deve ter pelo menos 3 caracteres')
    .matches(
      /^[a-zA-ZÀ-ÿ\s]+[\/\-\,\s][a-zA-ZÀ-ÿ\s]+$/,
      'Formato deve ser "Cidade/Estado" ou "Cidade, Estado"'
    ),

  contractDescription: yup
    .string()
    .required('Descrição do contrato é obrigatória')
    .min(10, 'Descrição deve ter pelo menos 10 caracteres')
    .max(1000, 'Descrição não pode exceder 1000 caracteres'),
});

// Tipos para TypeScript
export type ValidationErrors = {
  [key: string]: string;
};

export type MaskType = 'cpfCnpj' | 'currency' | 'none';

// Função helper para aplicar máscara baseada no tipo
export const applyMask = (value: string, maskType: MaskType): string => {
  switch (maskType) {
    case 'cpfCnpj':
      return maskCpfCnpj(value);
    case 'currency':
      return maskCurrency(value);
    default:
      return value;
  }
};

// Função para remover máscara (útil para salvar no banco)
export const removeMask = (value: string): string => {
  return value.replace(/\D/g, '');
};

// Hook customizado para usar com react-hook-form
export const getFieldMask = (fieldName: string): MaskType => {
  if (fieldName.includes('cpf') || fieldName.includes('cnpj')) return 'cpfCnpj';
  if (fieldName.includes('Value') || fieldName.includes('valor')) return 'currency';
  return 'none';
};