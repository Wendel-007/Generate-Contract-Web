// components/ToastContainer.tsx
import React from 'react';
import { Box, Slide, Alert, IconButton, Typography, alpha, styled } from '@mui/material';
import { Close, CheckCircle, Error, Warning, Info } from '@mui/icons-material';
import { useToast, Toast } from '../../contexts/ToastContext'; // IMPORTA DO CONTEXTO

const ToastWrapper = styled(Box)(({ theme }) => ({
  position: 'fixed',
  top: 24,
  right: 24,
  zIndex: 9999, // Z-INDEX MAIS ALTO
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
  maxWidth: 400,
  width: '100%',
  pointerEvents: 'none', // Permite cliques através do wrapper
  
  [theme.breakpoints.down('sm')]: {
    top: 16,
    right: 16,
    left: 16,
    maxWidth: 'none',
  },
}));

const StyledAlert = styled(Alert)<{ toasttype: Toast['type'] }>(({ theme, toasttype }) => {
  const getColors = () => {
    switch (toasttype) {
      case 'success':
        return {
          bg: alpha(theme.palette.success.main, 0.95),
          border: theme.palette.success.main,
          text: theme.palette.success.contrastText,
        };
      case 'error':
        return {
          bg: alpha(theme.palette.error.main, 0.95),
          border: theme.palette.error.main,
          text: theme.palette.error.contrastText,
        };
      case 'warning':
        return {
          bg: alpha(theme.palette.warning.main, 0.95),
          border: theme.palette.warning.main,
          text: theme.palette.warning.contrastText,
        };
      default:
        return {
          bg: alpha(theme.palette.info.main, 0.95),
          border: theme.palette.info.main,
          text: theme.palette.info.contrastText,
        };
    }
  };

  const colors = getColors();

  return {
    minWidth: 320,
    maxWidth: 400,
    backgroundColor: colors.bg,
    color: colors.text,
    border: `1px solid ${colors.border}`,
    borderRadius: 12,
    backdropFilter: 'blur(12px)',
    boxShadow: `0 8px 32px ${alpha(colors.border, 0.4)}`,
    pointerEvents: 'auto', // Permite cliques nos toasts
    
    '& .MuiAlert-icon': {
      color: colors.text,
      fontSize: '1.25rem',
    },
    
    '& .MuiAlert-message': {
      padding: 0,
      width: '100%',
    },
    
    '& .MuiAlert-action': {
      padding: 0,
      alignItems: 'flex-start',
      paddingTop: 2,
    },
  };
});

const ToastContent = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
});

const ToastTitle = styled(Typography)({
  fontSize: '0.875rem',
  fontWeight: 600,
  lineHeight: 1.3,
  margin: 0,
});

const ToastMessage = styled(Typography)({
  fontSize: '0.8rem',
  fontWeight: 400,
  lineHeight: 1.4,
  margin: 0,
  opacity: 0.9,
});

const getIcon = (type: Toast['type']) => {
  switch (type) {
    case 'success':
      return <CheckCircle fontSize="inherit" />;
    case 'error':
      return <Error fontSize="inherit" />;
    case 'warning':
      return <Warning fontSize="inherit" />;
    default:
      return <Info fontSize="inherit" />;
  }
};

interface ToastItemProps {
  toast: Toast;
}

const ToastItem: React.FC<ToastItemProps> = ({ toast }) => {
  const { removeToast } = useToast();


  return (
    <Slide direction="left" in={true} mountOnEnter unmountOnExit>
      <StyledAlert
        toasttype={toast.type}
        icon={getIcon(toast.type)}
        action={
          <IconButton
            size="small"
            onClick={() => {
              removeToast(toast.id);
            }}
            sx={{ 
              color: 'inherit',
              opacity: 0.8,
              '&:hover': { opacity: 1 },
            }}
          >
            <Close fontSize="small" />
          </IconButton>
        }
      >
        <ToastContent>
          <ToastTitle>{toast.title}</ToastTitle>
          {toast.message && (
            <ToastMessage>{toast.message}</ToastMessage>
          )}
        </ToastContent>
      </StyledAlert>
    </Slide>
  );
};

export const ToastContainer: React.FC = () => {
  const { toasts } = useToast();

  
  if (toasts.length === 0) {
    return null;
  }

  return (
    <ToastWrapper>
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </ToastWrapper>
  );
};