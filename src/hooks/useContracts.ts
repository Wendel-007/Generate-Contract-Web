// hooks/useContractsWithToast.ts
import { useState, useEffect, useCallback } from "react";
import { FormData } from "../types/FormData";
import * as contractApi from "../api/contracts";
import { useToast } from "../contexts/ToastContext";

export const useContracts = () => {
  const [loading, setLoading] = useState(false);
  const { showSuccess, showApiError } = useToast();

  const create = async (data: FormData) => {
    setLoading(true);
    try {
      const result = await contractApi.createContract(data);
      showSuccess('Contrato criado com sucesso!', 'O contrato foi cadastrado no sistema.');
      setLoading(false);
      return result;
    } catch (err: any) {
      showApiError(err);
      setLoading(false);
      throw err;
    }
  };

  return { create, loading };
};

export const useFetchContracts = (page: number, size: number) => {
  const [contracts, setContracts] = useState<any[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const { showApiError } = useToast();

  const fetchContracts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await contractApi.getContracts(page, size);
      setContracts(data.content || []);
      setTotalPages(data.totalPages || 0);
      setLoading(false);
    } catch (err: any) {
      showApiError(err);
      setLoading(false);
    }
  }, [page, size, showApiError]);

  useEffect(() => {
    fetchContracts();
  }, [fetchContracts]);

  return { contracts, totalPages, loading, fetchContracts };
};

export const useSyncContracts = () => {
  const [loading, setLoading] = useState(false);
  const { showSuccess, showApiError } = useToast();

  const sync = async () => {
    setLoading(true);
    try {
      const result = await contractApi.syncAllStatus();
      showSuccess('Sincronização concluída!', 'Todos os contratos foram sincronizados.');
      setLoading(false);
      return result;
    } catch (err: any) {
      showApiError(err);
      setLoading(false);
      throw err;
    }
  };

  return { sync, loading };
};