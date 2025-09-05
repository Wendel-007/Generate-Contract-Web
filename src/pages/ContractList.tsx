import React, { useState } from "react";
import { Container, Box,Typography } from "@mui/material";
import { useFetchContracts, useSyncContracts } from "../hooks/useContracts";
import { ContractHeader } from "../components/ContractList/ContractHeader";
import { ContractCard } from "../components/ContractList/ContractCard";
import { ContractPagination } from "../components/ContractList/ContractPagination";

export default function ContractList() {
  const [page, setPage] = useState(0);
  const size = 10;
  
  const { contracts, totalPages, loading, fetchContracts } = useFetchContracts(page, size);
  const { sync, loading: syncLoading } = useSyncContracts();

  const handleRefresh = async () => {
    try {
      await sync();
      await fetchContracts();
    } catch (err) {
      console.error(err);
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
        <ContractHeader
          contractsCount={contracts.length}
          syncLoading={syncLoading}
          onRefresh={handleRefresh}
        />

        {/* Contracts List */}
        <Box sx={{ mb: 4 }}>
            {loading ? (
                <Typography align="center" variant="body1" color="text.secondary">
                Carregando...
                </Typography>
            ) : contracts.length > 0 ? (
                // Contract Cards
                contracts.map((contract: any, index: number) => (
                <ContractCard key={contract.id} contract={contract} index={index} />
                ))
            ) : (
                <Typography
                align="center"
                variant="body1"
                color="text.secondary"
                sx={{ py: 4 }}
                >
                Nenhum contrato encontrado
                </Typography>
            )}
        </Box>


        {/* Pagination */}
        <ContractPagination
          currentPage={page}
          totalPages={totalPages}
          loading={loading}
          onPreviousPage={() => setPage(p => p - 1)}
          onNextPage={() => setPage(p => p + 1)}
        />
      </Container>
    </Box>
  );
}