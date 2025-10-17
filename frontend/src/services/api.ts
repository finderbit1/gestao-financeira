import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { AuthResponse, User, Account, Category, Transaction, DashboardData, CreateAccountRequest, CreateCategoryRequest, CreateTransactionRequest } from '@/types';

/**
 * Configuração base da API axios
 */
class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080/api',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Interceptor para adicionar token de autenticação
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Interceptor para tratar respostas e erros
    this.api.interceptors.response.use(
      (response: AxiosResponse) => {
        return response;
      },
      (error) => {
        if (error.response?.status === 401) {
          // Token expirado ou inválido
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Métodos de Autenticação
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.api.post('/auth/login', { email, password });
    return response.data;
  }

  async register(userData: { name: string; email: string; password: string; phone?: string }): Promise<AuthResponse> {
    const response = await this.api.post('/auth/register', userData);
    return response.data;
  }

  async validateToken(): Promise<boolean> {
    try {
      const response = await this.api.post('/auth/validate');
      return response.data.valid;
    } catch {
      return false;
    }
  }

  // Métodos de Usuário
  async getProfile(): Promise<User> {
    const response = await this.api.get('/users/profile');
    return response.data;
  }

  async updateProfile(userData: Partial<User>): Promise<User> {
    const response = await this.api.put('/users/profile', userData);
    return response.data;
  }

  async deactivateProfile(): Promise<void> {
    await this.api.delete('/users/profile');
  }

  // Métodos de Contas
  async getAccounts(): Promise<Account[]> {
    const response = await this.api.get('/accounts');
    return response.data;
  }

  async getAccount(id: number): Promise<Account> {
    const response = await this.api.get(`/accounts/${id}`);
    return response.data;
  }

  async createAccount(accountData: CreateAccountRequest): Promise<Account> {
    const response = await this.api.post('/accounts', accountData);
    return response.data;
  }

  async updateAccount(id: number, accountData: Partial<CreateAccountRequest>): Promise<Account> {
    const response = await this.api.put(`/accounts/${id}`, accountData);
    return response.data;
  }

  async deleteAccount(id: number): Promise<void> {
    await this.api.delete(`/accounts/${id}`);
  }

  // Métodos de Categorias
  async getCategories(): Promise<Category[]> {
    const response = await this.api.get('/categories');
    return response.data;
  }

  async getCategory(id: number): Promise<Category> {
    const response = await this.api.get(`/categories/${id}`);
    return response.data;
  }

  async createCategory(categoryData: CreateCategoryRequest): Promise<Category> {
    const response = await this.api.post('/categories', categoryData);
    return response.data;
  }

  async updateCategory(id: number, categoryData: Partial<CreateCategoryRequest>): Promise<Category> {
    const response = await this.api.put(`/categories/${id}`, categoryData);
    return response.data;
  }

  async deleteCategory(id: number): Promise<void> {
    await this.api.delete(`/categories/${id}`);
  }

  // Métodos de Transações
  async getTransactions(page = 0, size = 20): Promise<{ content: Transaction[]; totalElements: number; totalPages: number }> {
    const response = await this.api.get(`/transactions?page=${page}&size=${size}`);
    return response.data;
  }

  async getTransaction(id: number): Promise<Transaction> {
    const response = await this.api.get(`/transactions/${id}`);
    return response.data;
  }

  async createTransaction(transactionData: CreateTransactionRequest): Promise<Transaction> {
    const response = await this.api.post('/transactions', transactionData);
    return response.data;
  }

  async updateTransaction(id: number, transactionData: Partial<CreateTransactionRequest>): Promise<Transaction> {
    const response = await this.api.put(`/transactions/${id}`, transactionData);
    return response.data;
  }

  async deleteTransaction(id: number): Promise<void> {
    await this.api.delete(`/transactions/${id}`);
  }

  async getTransactionsByAccount(accountId: number, page = 0, size = 20): Promise<{ content: Transaction[]; totalElements: number; totalPages: number }> {
    const response = await this.api.get(`/transactions/account/${accountId}?page=${page}&size=${size}`);
    return response.data;
  }

  async getTransactionsByCategory(categoryId: number, page = 0, size = 20): Promise<{ content: Transaction[]; totalElements: number; totalPages: number }> {
    const response = await this.api.get(`/transactions/category/${categoryId}?page=${page}&size=${size}`);
    return response.data;
  }

  // Métodos de Dashboard
  async getDashboardData(): Promise<DashboardData> {
    const response = await this.api.get('/dashboard');
    return response.data;
  }

  async getMonthlyData(year: number, month: number): Promise<{ income: number; expense: number; balance: number }> {
    const response = await this.api.get(`/dashboard/monthly/${year}/${month}`);
    return response.data;
  }

  // Métodos de Relatórios
  async getIncomeReport(startDate: string, endDate: string): Promise<Array<{ date: string; amount: number }>> {
    const response = await this.api.get(`/reports/income?startDate=${startDate}&endDate=${endDate}`);
    return response.data;
  }

  async getExpenseReport(startDate: string, endDate: string): Promise<Array<{ date: string; amount: number }>> {
    const response = await this.api.get(`/reports/expense?startDate=${startDate}&endDate=${endDate}`);
    return response.data;
  }

  async getCategoryReport(startDate: string, endDate: string): Promise<Array<{ category: string; amount: number; percentage: number }>> {
    const response = await this.api.get(`/reports/category?startDate=${startDate}&endDate=${endDate}`);
    return response.data;
  }
}

// Instância singleton da API
export const apiService = new ApiService();
export default apiService;
