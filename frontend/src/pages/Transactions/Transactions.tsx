import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Alert,
  CircularProgress,
  TablePagination,
  Fab,
  Grid,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Receipt as ReceiptIcon,
  TrendingUp,
  TrendingDown,
  SwapHoriz,
} from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import { Transaction, TransactionType, CreateTransactionRequest, Account, Category } from '@/types';
import { apiService } from '@/services/api';

const Transactions: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalElements, setTotalElements] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<CreateTransactionRequest>();

  const transactionType = watch('transactionType');

  useEffect(() => {
    loadData();
  }, [page, rowsPerPage]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [transactionsData, accountsData, categoriesData] = await Promise.all([
        apiService.getTransactions(page, rowsPerPage),
        apiService.getAccounts(),
        apiService.getCategories(),
      ]);

      setTransactions(transactionsData.content);
      setTotalElements(transactionsData.totalElements);
      setAccounts(accountsData);
      setCategories(categoriesData);
    } catch (err: any) {
      setError('Erro ao carregar dados');
      console.error('Erro ao carregar dados:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (transaction?: Transaction) => {
    setEditingTransaction(transaction || null);
    reset(transaction ? {
      ...transaction,
      transactionDate: new Date(transaction.transactionDate).toISOString().slice(0, 16),
    } : {
      transactionDate: new Date().toISOString().slice(0, 16),
    });
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingTransaction(null);
    reset({});
  };

  const onSubmit = async (data: CreateTransactionRequest) => {
    try {
      if (editingTransaction) {
        await apiService.updateTransaction(editingTransaction.id, data);
      } else {
        await apiService.createTransaction(data);
      }
      await loadData();
      handleCloseDialog();
    } catch (err: any) {
      setError('Erro ao salvar transação');
      console.error('Erro ao salvar transação:', err);
    }
  };

  const handleDelete = async (transaction: Transaction) => {
    if (window.confirm(`Tem certeza que deseja excluir a transação "${transaction.description}"?`)) {
      try {
        await apiService.deleteTransaction(transaction.id);
        await loadData();
      } catch (err: any) {
        setError('Erro ao excluir transação');
        console.error('Erro ao excluir transação:', err);
      }
    }
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('pt-BR');
  };

  const getTransactionTypeIcon = (type: TransactionType) => {
    switch (type) {
      case TransactionType.INCOME:
        return <TrendingUp color="success" />;
      case TransactionType.EXPENSE:
        return <TrendingDown color="error" />;
      case TransactionType.TRANSFER:
        return <SwapHoriz color="info" />;
      default:
        return <ReceiptIcon />;
    }
  };

  const getTransactionTypeColor = (type: TransactionType) => {
    switch (type) {
      case TransactionType.INCOME:
        return 'success';
      case TransactionType.EXPENSE:
        return 'error';
      case TransactionType.TRANSFER:
        return 'info';
      default:
        return 'default';
    }
  };

  const getTransactionTypeLabel = (type: TransactionType) => {
    const labels = {
      [TransactionType.INCOME]: 'Receita',
      [TransactionType.EXPENSE]: 'Despesa',
      [TransactionType.TRANSFER]: 'Transferência',
    };
    return labels[type];
  };

  const getFilteredCategories = () => {
    if (!transactionType) return categories;
    return categories.filter(category => {
      if (transactionType === TransactionType.INCOME) {
        return category.categoryType === 'INCOME';
      } else if (transactionType === TransactionType.EXPENSE) {
        return category.categoryType === 'EXPENSE';
      }
      return true;
    });
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" gutterBottom>
            Transações
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Gerencie suas receitas, despesas e transferências
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
        >
          Nova Transação
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Data</TableCell>
                <TableCell>Descrição</TableCell>
                <TableCell>Categoria</TableCell>
                <TableCell>Conta</TableCell>
                <TableCell>Tipo</TableCell>
                <TableCell>Valor</TableCell>
                <TableCell align="center">Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id} hover>
                  <TableCell>
                    <Typography variant="body2">
                      {formatDate(transaction.transactionDate)}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {new Date(transaction.transactionDate).toLocaleTimeString('pt-BR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {transaction.description}
                    </Typography>
                    {transaction.notes && (
                      <Typography variant="caption" color="text.secondary" display="block">
                        {transaction.notes}
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {transaction.category?.name || 'N/A'}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {transaction.account?.name || 'N/A'}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      icon={getTransactionTypeIcon(transaction.transactionType)}
                      label={getTransactionTypeLabel(transaction.transactionType)}
                      color={getTransactionTypeColor(transaction.transactionType) as any}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Typography
                      variant="body2"
                      fontWeight="bold"
                      color={
                        transaction.transactionType === TransactionType.INCOME
                          ? 'success.main'
                          : transaction.transactionType === TransactionType.EXPENSE
                          ? 'error.main'
                          : 'info.main'
                      }
                    >
                      {transaction.transactionType === TransactionType.EXPENSE ? '-' : '+'}
                      {formatCurrency(transaction.amount)}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <IconButton
                      size="small"
                      onClick={() => handleOpenDialog(transaction)}
                      color="primary"
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDelete(transaction)}
                      color="error"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={totalElements}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>

      {/* FAB para nova transação em mobile */}
      <Fab
        color="primary"
        aria-label="add"
        sx={{
          position: 'fixed',
          bottom: 16,
          right: 16,
          display: { xs: 'flex', md: 'none' },
        }}
        onClick={() => handleOpenDialog()}
      >
        <AddIcon />
      </Fab>

      {/* Dialog para criar/editar transação */}
      <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingTransaction ? 'Editar Transação' : 'Nova Transação'}
        </DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogContent>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  {...register('description', {
                    required: 'Descrição é obrigatória',
                    minLength: {
                      value: 2,
                      message: 'Descrição deve ter pelo menos 2 caracteres',
                    },
                    maxLength: {
                      value: 255,
                      message: 'Descrição deve ter no máximo 255 caracteres',
                    },
                  })}
                  margin="normal"
                  required
                  fullWidth
                  label="Descrição"
                  error={!!errors.description}
                  helperText={errors.description?.message}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  {...register('amount', {
                    required: 'Valor é obrigatório',
                    valueAsNumber: true,
                    min: {
                      value: 0.01,
                      message: 'Valor deve ser maior que zero',
                    },
                  })}
                  margin="normal"
                  required
                  fullWidth
                  label="Valor"
                  type="number"
                  inputProps={{ step: '0.01', min: '0.01' }}
                  error={!!errors.amount}
                  helperText={errors.amount?.message}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  {...register('transactionDate', {
                    required: 'Data da transação é obrigatória',
                  })}
                  margin="normal"
                  required
                  fullWidth
                  label="Data e Hora"
                  type="datetime-local"
                  InputLabelProps={{ shrink: true }}
                  error={!!errors.transactionDate}
                  helperText={errors.transactionDate?.message}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  {...register('transactionType', {
                    required: 'Tipo da transação é obrigatório',
                  })}
                  margin="normal"
                  required
                  fullWidth
                  select
                  label="Tipo da transação"
                  error={!!errors.transactionType}
                  helperText={errors.transactionType?.message}
                >
                  {Object.values(TransactionType).map((type) => (
                    <MenuItem key={type} value={type}>
                      {getTransactionTypeLabel(type)}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  {...register('accountId', {
                    required: 'Conta é obrigatória',
                    valueAsNumber: true,
                  })}
                  margin="normal"
                  required
                  fullWidth
                  select
                  label="Conta"
                  error={!!errors.accountId}
                  helperText={errors.accountId?.message}
                >
                  {accounts.map((account) => (
                    <MenuItem key={account.id} value={account.id}>
                      {account.name}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  {...register('categoryId', {
                    required: 'Categoria é obrigatória',
                    valueAsNumber: true,
                  })}
                  margin="normal"
                  required
                  fullWidth
                  select
                  label="Categoria"
                  error={!!errors.categoryId}
                  helperText={errors.categoryId?.message}
                >
                  {getFilteredCategories().map((category) => (
                    <MenuItem key={category.id} value={category.id}>
                      {category.name}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  {...register('notes', {
                    maxLength: {
                      value: 500,
                      message: 'Observações devem ter no máximo 500 caracteres',
                    },
                  })}
                  margin="normal"
                  fullWidth
                  label="Observações"
                  multiline
                  rows={3}
                  error={!!errors.notes}
                  helperText={errors.notes?.message}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>
              Cancelar
            </Button>
            <Button type="submit" variant="contained">
              {editingTransaction ? 'Atualizar' : 'Criar'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default Transactions;
