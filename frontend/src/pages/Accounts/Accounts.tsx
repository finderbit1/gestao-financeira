import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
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
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  AccountBalance,
} from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import { Account, AccountType, CreateAccountRequest } from '@/types';
import { apiService } from '@/services/api';

const Accounts: React.FC = () => {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState<Account | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateAccountRequest>();

  useEffect(() => {
    loadAccounts();
  }, []);

  const loadAccounts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getAccounts();
      setAccounts(data);
    } catch (err: any) {
      setError('Erro ao carregar contas');
      console.error('Erro ao carregar contas:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (account?: Account) => {
    setEditingAccount(account || null);
    reset(account || {});
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingAccount(null);
    reset({});
  };

  const onSubmit = async (data: CreateAccountRequest) => {
    try {
      if (editingAccount) {
        await apiService.updateAccount(editingAccount.id, data);
      } else {
        await apiService.createAccount(data);
      }
      await loadAccounts();
      handleCloseDialog();
    } catch (err: any) {
      setError('Erro ao salvar conta');
      console.error('Erro ao salvar conta:', err);
    }
  };

  const handleDelete = async (account: Account) => {
    if (window.confirm(`Tem certeza que deseja excluir a conta "${account.name}"?`)) {
      try {
        await apiService.deleteAccount(account.id);
        await loadAccounts();
      } catch (err: any) {
        setError('Erro ao excluir conta');
        console.error('Erro ao excluir conta:', err);
      }
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const getAccountTypeLabel = (type: AccountType) => {
    const labels = {
      [AccountType.CHECKING]: 'Conta Corrente',
      [AccountType.SAVINGS]: 'Poupança',
      [AccountType.INVESTMENT]: 'Investimento',
      [AccountType.CREDIT_CARD]: 'Cartão de Crédito',
      [AccountType.CASH]: 'Dinheiro',
      [AccountType.OTHER]: 'Outro',
    };
    return labels[type];
  };

  const getAccountTypeColor = (type: AccountType) => {
    const colors = {
      [AccountType.CHECKING]: 'primary',
      [AccountType.SAVINGS]: 'success',
      [AccountType.INVESTMENT]: 'warning',
      [AccountType.CREDIT_CARD]: 'error',
      [AccountType.CASH]: 'info',
      [AccountType.OTHER]: 'default',
    };
    return colors[type];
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
            Contas
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Gerencie suas contas financeiras
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
        >
          Nova Conta
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {accounts.map((account) => (
          <Grid item xs={12} sm={6} md={4} key={account.id}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <AccountBalance color="primary" />
                    <Typography variant="h6" component="div">
                      {account.name}
                    </Typography>
                  </Box>
                  <Box>
                    <IconButton
                      size="small"
                      onClick={() => handleOpenDialog(account)}
                      color="primary"
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDelete(account)}
                      color="error"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </Box>

                <Chip
                  label={getAccountTypeLabel(account.accountType)}
                  color={getAccountTypeColor(account.accountType) as any}
                  size="small"
                  sx={{ mb: 2 }}
                />

                <Typography variant="h4" color="primary" gutterBottom>
                  {formatCurrency(account.balance)}
                </Typography>

                {account.description && (
                  <Typography variant="body2" color="text.secondary">
                    {account.description}
                  </Typography>
                )}

                <Typography variant="caption" color="text.secondary" display="block" mt={1}>
                  Criada em: {new Date(account.createdAt).toLocaleDateString('pt-BR')}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}

        {accounts.length === 0 && (
          <Grid item xs={12}>
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <AccountBalance sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  Nenhuma conta cadastrada
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Crie sua primeira conta para começar a gerenciar suas finanças
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => handleOpenDialog()}
                >
                  Criar Primeira Conta
                </Button>
              </CardContent>
            </Card>
          </Grid>
        )}
      </Grid>

      {/* Dialog para criar/editar conta */}
      <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingAccount ? 'Editar Conta' : 'Nova Conta'}
        </DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogContent>
            <TextField
              {...register('name', {
                required: 'Nome da conta é obrigatório',
                minLength: {
                  value: 2,
                  message: 'Nome deve ter pelo menos 2 caracteres',
                },
                maxLength: {
                  value: 100,
                  message: 'Nome deve ter no máximo 100 caracteres',
                },
              })}
              margin="normal"
              required
              fullWidth
              label="Nome da conta"
              error={!!errors.name}
              helperText={errors.name?.message}
            />

            <TextField
              {...register('description', {
                maxLength: {
                  value: 255,
                  message: 'Descrição deve ter no máximo 255 caracteres',
                },
              })}
              margin="normal"
              fullWidth
              label="Descrição"
              multiline
              rows={3}
              error={!!errors.description}
              helperText={errors.description?.message}
            />

            <TextField
              {...register('accountType', {
                required: 'Tipo da conta é obrigatório',
              })}
              margin="normal"
              required
              fullWidth
              select
              label="Tipo da conta"
              error={!!errors.accountType}
              helperText={errors.accountType?.message}
            >
              {Object.values(AccountType).map((type) => (
                <MenuItem key={type} value={type}>
                  {getAccountTypeLabel(type)}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              {...register('balance', {
                valueAsNumber: true,
                min: {
                  value: 0,
                  message: 'Saldo não pode ser negativo',
                },
              })}
              margin="normal"
              fullWidth
              label="Saldo inicial"
              type="number"
              inputProps={{ step: '0.01', min: '0' }}
              error={!!errors.balance}
              helperText={errors.balance?.message}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>
              Cancelar
            </Button>
            <Button type="submit" variant="contained">
              {editingAccount ? 'Atualizar' : 'Criar'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default Accounts;
