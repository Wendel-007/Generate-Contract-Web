// hooks/useContractForm.ts
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { FormData } from '../types/FormData';
import { contractValidationSchema } from '../utils/validations';

export const useContractForm = () => {
  const { control, handleSubmit, formState, reset } = useForm<FormData>({
    resolver: yupResolver(contractValidationSchema),
    mode: 'onChange',
    defaultValues: {
      contractorFullName: '',
      contractorCpfCnpj: '',
      contractorEmail: '',
      contractedFullName: '',
      contractedCpfCnpj: '',
      contractedEmail: '',
      contractValue: 0,
      startDate: '',
      termMonths: 0,
      cityState: '',
      contractDescription: ''
    }
  });

  return { control, handleSubmit, formState, reset };
};