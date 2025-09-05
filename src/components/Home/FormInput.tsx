import React from "react";
import { Controller } from "react-hook-form";
import { TextField, styled, alpha } from "@mui/material";
import { FormData } from "../../types/FormData";
import { applyMask, formatCurrencyFromNumber, unmaskCurrency } from "../../utils/validations";

type Props = {
  name: keyof FormData;
  control: any;
  label: string;
  type?: string;
  multiline?: boolean;
  rows?: number;
  maskType?: 'cpfCnpj' | 'currency' | 'none';
};

// TextField 
const StyledTextField = styled(TextField)(({ theme, multiline }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: 8,
    backgroundColor: theme.palette.background.paper,
    transition: 'all 0.2s ease',
    
    '& fieldset': {
      borderColor: alpha(theme.palette.divider, 0.5),
    },
    
    '&:hover': {
      '& fieldset': {
        borderColor: alpha(theme.palette.primary.main, 0.7),
      },
    },
    
    '&.Mui-focused': {
      '& fieldset': {
        borderColor: theme.palette.primary.main,
        borderWidth: 2,
      },
    },
    
    '&.Mui-error': {
      '& fieldset': {
        borderColor: theme.palette.error.main,
      },
    },
  },
  
  // Ajuste para campos multiline
  ...(multiline && {
    '& .MuiOutlinedInput-root': {
      '& .MuiOutlinedInput-input': {
        padding: '14px',
      },
    },
  }),
  
  // Label simplificado
  '& .MuiInputLabel-root': {
    '&.Mui-focused': {
      color: theme.palette.primary.main,
    },
  },
  
  // Helper text
  '& .MuiFormHelperText-root': {
    marginLeft: 0,
    marginTop: 6,
    
    '&.Mui-error': {
      color: theme.palette.error.main,
    },
  },
  
  // Campos de data
  '& input[type="date"]': {
    colorScheme: theme.palette.mode === 'dark' ? 'dark' : 'light',
  },
  
}));

export const FormInput: React.FC<Props> = ({
  name,
  control,
  label,
  type = "text",
  multiline = false,
  rows,
  maskType = "none",
}) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, value, ...field }, fieldState: { error } }) => {
        const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
          let inputValue = event.target.value;

          // Aplica máscara se necessário
          if (maskType !== 'none') {
            inputValue = applyMask(inputValue, maskType);
          }

          // Para campos de moeda, converte para número e salva
          if (maskType === 'currency') {
            const numericValue = unmaskCurrency(inputValue);
            onChange(numericValue);
          } else {
            onChange(inputValue);
          }
        };

        // Formata o valor para exibição
        const getDisplayValue = () => {
          if (!value && value !== 0) return '';
          
          if (maskType === 'currency') {
            if (typeof value === 'number') {
              return formatCurrencyFromNumber(value);
            }
            const numValue = parseFloat(value.toString()) || 0;
            return formatCurrencyFromNumber(numValue);
          } else if (maskType === 'cpfCnpj') {
            return applyMask(value.toString(), 'cpfCnpj');
          } else {
            return value.toString();
          }
        };

        return (
          <StyledTextField
            {...field}
            value={getDisplayValue()}
            onChange={handleChange}
            fullWidth
            label={label}
            type={type === "currency" ? "text" : type}
            multiline={multiline}
            rows={rows}
            error={!!error}
            helperText={error?.message}
            InputLabelProps={
              type === "date" 
                ? { shrink: true } 
                : undefined
            }
            inputProps={{
              ...(type === "number" && maskType !== 'currency' ? {
                min: 0,
                step: name.includes("Value") ? "0.01" : "1",
              } : {}),
              ...((maskType === "cpfCnpj") ? {
                autoComplete: "off",
                inputMode: "numeric",
                maxLength: 18, 
              } : {}),
              ...(maskType === "currency" ? {
                inputMode: "decimal",
                autoComplete: "off",
              } : {}),
            }}
            placeholder={
              type === "date" 
                ? "dd/mm/aaaa"
                : maskType === "currency"
                ? "0,00"
                : maskType === "cpfCnpj"
                ? "000.000.000-00 ou 00.000.000/0000-00"
                : type === "number"
                ? "0"
                : `Digite ${label.toLowerCase()}`
            }
          />
        );
      }}
    />
  );
};