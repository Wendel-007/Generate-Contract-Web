import React from 'react';
import { Box, Button, Typography, Paper } from '@mui/material';

interface ContractPaginationProps {
  currentPage: number;
  totalPages: number;
  loading: boolean;
  onPreviousPage: () => void;
  onNextPage: () => void;
}

export const ContractPagination: React.FC<ContractPaginationProps> = ({
  currentPage,
  totalPages,
  loading,
  onPreviousPage,
  onNextPage
}) => {
  if (totalPages <= 1) return null;

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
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
          justifyContent: 'center',
          alignItems: 'center',
          gap: 2
        }}
      >
        <Button
          variant="outlined"
          disabled={currentPage === 0 || loading}
          onClick={onPreviousPage}
          sx={{
            borderRadius: 3,
            textTransform: 'none',
            fontWeight: 600,
            borderColor: 'primary.main',
            color: 'primary.main',
            minWidth: { xs: '100%', sm: 'auto' },
            '&:hover': {
              backgroundColor: 'primary.main',
              color: 'white',
              transform: 'translateY(-1px)',
              boxShadow: '0 4px 12px rgba(33, 150, 243, 0.3)',
            },
            '&:disabled': {
              borderColor: 'rgba(0, 0, 0, 0.12)',
              color: 'rgba(0, 0, 0, 0.26)',
            },
            transition: 'all 0.3s ease',
          }}
        >
          ← Página Anterior
        </Button>

        <Typography
          variant="body1"
          sx={{
            px: 2,
            py: 1,
            backgroundColor: 'rgba(33, 150, 243, 0.1)',
            borderRadius: 2,
            color: 'primary.main',
            fontWeight: 600,
            minWidth: 'fit-content',
            textAlign: 'center'
          }}
        >
          {currentPage + 1} de {totalPages}
        </Typography>

        <Button
          variant="outlined"
          disabled={currentPage + 1 >= totalPages || loading}
          onClick={onNextPage}
          sx={{
            borderRadius: 3,
            textTransform: 'none',
            fontWeight: 600,
            borderColor: 'primary.main',
            color: 'primary.main',
            minWidth: { xs: '100%', sm: 'auto' },
            '&:hover': {
              backgroundColor: 'primary.main',
              color: 'white',
              transform: 'translateY(-1px)',
              boxShadow: '0 4px 12px rgba(33, 150, 243, 0.3)',
            },
            '&:disabled': {
              borderColor: 'rgba(0, 0, 0, 0.12)',
              color: 'rgba(0, 0, 0, 0.26)',
            },
            transition: 'all 0.3s ease',
          }}
        >
          Próxima Página →
        </Button>
      </Box>
    </Paper>
  );
};