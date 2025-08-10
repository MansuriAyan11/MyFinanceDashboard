// frontend/src/services/finance.js

// ✅ FIX: globalAxiosInstance ko import karein
import { globalAxiosInstance } from '../context/AuthContext'; 

// Ab API_URL ki zaroorat nahi, kyunki globalAxiosInstance mein baseURL set hai

export const listTransactions = async (params) => {
    // ✅ FIX: Use globalAxiosInstance instead of direct axios
    const response = await globalAxiosInstance.get('transactions/', { params }); 
    return response.data;
};

export const createTransaction = async (data) => {
    const response = await globalAxiosInstance.post('transactions/', data);
    return response.data;
};

export const updateTransaction = async (id, data) => {
    const response = await globalAxiosInstance.put(`transactions/${id}/`, data);
    return response.data;
};

export const deleteTransaction = async (id) => {
    const response = await globalAxiosInstance.delete(`transactions/${id}/`);
    return response.data;
};

export const listCategories = async (params) => {
    const response = await globalAxiosInstance.get('categories/', { params });
    return response.data;
};

export const createCategory = async (data) => {
    const response = await globalAxiosInstance.post('categories/', data);
    return response.data;
};

export const getDashboardSummary = async ({ month, year }) => {
    const response = await globalAxiosInstance.get('dashboard/summary/', {
        params: { month, year }
    });
    return response.data;
};
export const getMonthlySummary = async () => {
  const currentYear = new Date().getFullYear();
  const response = await globalAxiosInstance.get('reports/monthly/', {
    params: { year: currentYear }
  });
  return response.data;
};
export const deleteCategory = async (id) => {
    const response = await globalAxiosInstance.delete(`categories/${id}/`);
    return response.data;
};