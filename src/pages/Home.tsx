import React from "react";
import { 
  Container, 
  Typography, 
  Box, 
  Button, 
  CircularProgress, 
  Paper,
} from "@mui/material";
import { FormInput } from "../components/Home/FormInput";
import { useContracts } from "../hooks/useContracts";
import { FormData } from "../types/FormData";
import { useContractForm } from "../hooks/useContractForm";

export default function Home() {
  
  const { control, handleSubmit, formState: { errors }, reset } = useContractForm();

  const { create, loading } = useContracts();

  const onSubmit = async (data: FormData) => {
    try {
      await create(data);
      reset();
    } catch (err) {
      console.error('Erro ao criar contrato:', err);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        py: { xs: 2, md: 4 },
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box
          sx={{
            textAlign: 'center',
            mb: 4,
          }}
        >
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1,
              fontSize: { xs: '2rem', md: '3rem' }
            }}
          >
            Criar Contrato
          </Typography>
          <Typography
            variant="subtitle1"
            color="text.secondary"
            sx={{ maxWidth: 600, mx: 'auto', mb: 2 }}
          >
            Preencha os dados abaixo para gerar um novo contrato de forma rápida e segura
          </Typography>
          
          <Button
            variant="outlined"
            onClick={() => window.location.href = '/contracts'}
            sx={{
              borderRadius: 3,
              textTransform: 'none',
              fontWeight: 600,
              borderColor: 'primary.main',
              color: 'primary.main',
              px: 3,
              py: 1,
              '&:hover': {
                backgroundColor: 'primary.main',
                color: 'white',
                transform: 'translateY(-1px)',
                boxShadow: '0 4px 12px rgba(33, 150, 243, 0.3)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            📋 Ver Meus Contratos
          </Button>
        </Box>

        {/* Main Form */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: 3,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
          }}
        >
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Seção Contratante */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 600,
                  color: '#1976d2',
                  mb: 3,
                  display: 'flex',
                  alignItems: 'center',
                  '&::before': {
                    content: '""',
                    width: 4,
                    height: 24,
                    backgroundColor: '#1976d2',
                    marginRight: 2,
                    borderRadius: 2,
                  }
                }}
              >
                Dados do Contratante
              </Typography>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <FormInput 
                  name="contractorFullName" 
                  control={control} 
                  label="Nome Completo do Contratante" 
                />
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    gap: 2,
                  }}
                >
                  <FormInput 
                    name="contractorCpfCnpj" 
                    control={control} 
                    label="CPF/CNPJ do Contratante" 
                    maskType="cpfCnpj"
                  />
                  <FormInput 
                    name="contractorEmail" 
                    control={control} 
                    label="Email do Contratante" 
                    type="email"
                  />
                </Box>
              </Box>
            </Box>

            {/* Seção Contratado */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 600,
                  color: '#1976d2',
                  mb: 3,
                  display: 'flex',
                  alignItems: 'center',
                  '&::before': {
                    content: '""',
                    width: 4,
                    height: 24,
                    backgroundColor: '#1976d2',
                    marginRight: 2,
                    borderRadius: 2,
                  }
                }}
              >
                Dados do Contratado
              </Typography>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <FormInput 
                  name="contractedFullName" 
                  control={control} 
                  label="Nome Completo do Contratado" 
                />
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    gap: 2,
                  }}
                >
                  <FormInput 
                    name="contractedCpfCnpj" 
                    control={control} 
                    label="CPF/CNPJ do Contratado" 
                    maskType="cpfCnpj"
                  />
                  <FormInput 
                    name="contractedEmail" 
                    control={control} 
                    label="Email do Contratado" 
                    type="email"
                  />
                </Box>
              </Box>
            </Box>

            {/* Seção Informações do Contrato */}
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 600,
                  color: '#1976d2',
                  mb: 3,
                  display: 'flex',
                  alignItems: 'center',
                  '&::before': {
                    content: '""',
                    width: 4,
                    height: 24,
                    backgroundColor: '#1976d2',
                    marginRight: 2,
                    borderRadius: 2,
                  }
                }}
              >
                Informações do Contrato
              </Typography>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    gap: 2,
                  }}
                >
                  <FormInput 
                    name="contractValue" 
                    control={control} 
                    label="Valor do Contrato (R$)" 
                    type="currency"
                    maskType="currency"
                  />
                  <FormInput 
                    name="startDate" 
                    control={control} 
                    label="Data de Início" 
                    type="date" 
                  />
                </Box>
                
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    gap: 2,
                  }}
                >
                  <FormInput 
                    name="termMonths" 
                    control={control} 
                    label="Prazo (meses)" 
                    type="number" 
                  />
                  <FormInput 
                    name="cityState" 
                    control={control} 
                    label="Cidade/Estado" 
                  />
                </Box>
                
                <FormInput
                  name="contractDescription"
                  control={control}
                  label="Descrição do Contrato"
                  multiline
                  rows={4}
                />
              </Box>
            </Box>

            {/* Submit Button */}
            <Box sx={{ mt: 4, textAlign: 'center' }}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={loading}
                sx={{
                  py: 1.5,
                  px: 4,
                  borderRadius: 3,
                  textTransform: 'none',
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
                  boxShadow: '0 8px 20px rgba(33, 150, 243, 0.3)',
                  minWidth: { xs: '100%', sm: 200 },
                  '&:hover': {
                    boxShadow: '0 12px 25px rgba(33, 150, 243, 0.4)',
                    transform: 'translateY(-2px)',
                  },
                  '&:disabled': {
                    background: 'rgba(0, 0, 0, 0.12)',
                    boxShadow: 'none',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                {loading ? (
                  <CircularProgress size={24} sx={{ color: 'white' }} />
                ) : (
                  "Criar Contrato"
                )}
              </Button>
            </Box>
          </form>
        </Paper>
      </Container>
    </Box>
  );
}