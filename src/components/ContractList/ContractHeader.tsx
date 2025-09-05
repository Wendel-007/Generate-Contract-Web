import React from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  CircularProgress,
  Tooltip,
  useTheme
} from '@mui/material';
import { Refresh as RefreshIcon } from '@mui/icons-material';

interface ContractHeaderProps {
  contractsCount: number;
  syncLoading: boolean;
  onRefresh: () => void;
}

export const ContractHeader: React.FC<ContractHeaderProps> = ({
  contractsCount,
  syncLoading,
  onRefresh
}) => {
  const theme = useTheme();

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        mb: 4,
        borderRadius: 3,
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'stretch', sm: 'center' },
          gap: 2
        }}
      >
        <Box>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: { xs: '2rem', md: '2.5rem' }
            }}
          >
            Meus Contratos
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
            {contractsCount > 0 
              ? `${contractsCount} contrato${contractsCount > 1 ? 's' : ''} encontrado${contractsCount > 1 ? 's' : ''}`
              : 'Nenhum contrato encontrado'
            }
          </Typography>
          
          <Button
            variant="outlined"
            onClick={() => window.location.href = '/'}
            sx={{
              mt: 2,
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
            ➕ Criar Novo Contrato
          </Button>
        </Box>

        <Tooltip title="Sincronizar status dos contratos">
          <Button
            variant="contained"
            onClick={onRefresh}
            disabled={syncLoading}
            startIcon={syncLoading ? <CircularProgress size={20} /> : <RefreshIcon />}
            sx={{
              borderRadius: 3,
              textTransform: 'none',
              fontWeight: 600,
              background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
              boxShadow: '0 4px 12px rgba(33, 150, 243, 0.3)',
              minWidth: { xs: '100%', sm: 'auto' },
              '&:hover': {
                boxShadow: '0 6px 16px rgba(33, 150, 243, 0.4)',
                transform: 'translateY(-1px)',
              },
              '&:disabled': {
                background: 'rgba(0, 0, 0, 0.12)',
                boxShadow: 'none',
              },
              transition: 'all 0.3s ease',
            }}
          >
            {syncLoading ? 'Atualizando...' : 'Atualizar Status'}
          </Button>
        </Tooltip>
      </Box>
    </Paper>
  );
};