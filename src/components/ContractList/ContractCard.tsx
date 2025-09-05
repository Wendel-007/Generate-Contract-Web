import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Divider,
  Fade
} from '@mui/material';
import {
  CalendarToday as CalendarIcon,
  AttachMoney as MoneyIcon,
  LocationOn as LocationIcon,
  Person as PersonIcon,
  Description as DescriptionIcon,
  Schedule as ScheduleIcon
} from '@mui/icons-material';

interface Contract {
  id: string;
  contractedFullName: string;
  contractDescription: string;
  contractValue: number;
  startDate: string;
  termMonths: number;
  cityState: string;
  assinafyStatus: string;
}

interface ContractCardProps {
  contract: Contract;
  index: number;
}

export const ContractCard: React.FC<ContractCardProps> = ({ contract, index }) => {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case "pending_signature":
        return {
          color: "warning" as const,
          label: "Pendente de Assinatura",
          bgColor: "rgba(255, 152, 0, 0.1)",
          textColor: "#f57c00"
        };
      case "certificated":
        return {
          color: "success" as const,
          label: "Assinado",
          bgColor: "rgba(76, 175, 80, 0.1)",
          textColor: "#388e3c"
        };
      default:
        return {
          color: "default" as const,
          label: status,
          bgColor: "rgba(158, 158, 158, 0.1)",
          textColor: "#757575"
        };
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const statusConfig = getStatusConfig(contract.assinafyStatus);

  return (
    <Fade in timeout={300 + (index * 100)}>
      <Card
        sx={{
          mb: 3,
          borderRadius: 3,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          overflow: 'hidden',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.12)',
          }
        }}
      >
        <CardContent sx={{ p: { xs: 2, md: 3 } }}>
          {/* Header do Card */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', sm: 'center' },
              mb: 3,
              gap: 2
            }}
          >
            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 600,
                  color: '#1a1a1a',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  mb: 0.5
                }}
              >
                <PersonIcon color="primary" />
                {contract.contractedFullName}
              </Typography>
            </Box>

            <Chip
              label={statusConfig.label}
              color={statusConfig.color}
              sx={{
                borderRadius: 2,
                fontWeight: 600,
                fontSize: '0.875rem',
                height: 36,
                backgroundColor: statusConfig.bgColor,
                color: statusConfig.textColor,
                border: `1px solid ${statusConfig.textColor}30`,
              }}
            />
          </Box>

          {/* Descrição */}
          <Box sx={{ mb: 3 }}>
            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 1,
                lineHeight: 1.6
              }}
            >
              <DescriptionIcon sx={{ mt: 0.1, fontSize: 18, color: 'primary.main' }} />
              {contract.contractDescription}
            </Typography>
          </Box>

          <Divider sx={{ my: 2, borderStyle: 'dashed', opacity: 0.3 }} />

          {/* Informações Detalhadas */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { 
                xs: '1fr', 
                sm: 'repeat(2, 1fr)', 
                md: 'repeat(4, 1fr)' 
              },
              gap: 2,
              mt: 2
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <MoneyIcon sx={{ color: 'success.main', fontSize: 20 }} />
              <Box>
                <Typography variant="caption" color="text.secondary" display="block">
                  Valor
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {formatCurrency(contract.contractValue)}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CalendarIcon sx={{ color: 'info.main', fontSize: 20 }} />
              <Box>
                <Typography variant="caption" color="text.secondary" display="block">
                  Data de Início
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {formatDate(contract.startDate)}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <ScheduleIcon sx={{ color: 'warning.main', fontSize: 20 }} />
              <Box>
                <Typography variant="caption" color="text.secondary" display="block">
                  Prazo
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {contract.termMonths} mês{contract.termMonths > 1 ? 'es' : ''}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <LocationIcon sx={{ color: 'error.main', fontSize: 20 }} />
              <Box>
                <Typography variant="caption" color="text.secondary" display="block">
                  Localização
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {contract.cityState}
                </Typography>
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Fade>
  );
};