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
  Avatar,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Category as CategoryIcon,
} from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import { Category, CategoryType, CreateCategoryRequest } from '@/types';
import { apiService } from '@/services/api';

const Categories: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateCategoryRequest>();

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getCategories();
      setCategories(data);
    } catch (err: any) {
      setError('Erro ao carregar categorias');
      console.error('Erro ao carregar categorias:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (category?: Category) => {
    setEditingCategory(category || null);
    reset(category || {});
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingCategory(null);
    reset({});
  };

  const onSubmit = async (data: CreateCategoryRequest) => {
    try {
      if (editingCategory) {
        await apiService.updateCategory(editingCategory.id, data);
      } else {
        await apiService.createCategory(data);
      }
      await loadCategories();
      handleCloseDialog();
    } catch (err: any) {
      setError('Erro ao salvar categoria');
      console.error('Erro ao salvar categoria:', err);
    }
  };

  const handleDelete = async (category: Category) => {
    if (window.confirm(`Tem certeza que deseja excluir a categoria "${category.name}"?`)) {
      try {
        await apiService.deleteCategory(category.id);
        await loadCategories();
      } catch (err: any) {
        setError('Erro ao excluir categoria');
        console.error('Erro ao excluir categoria:', err);
      }
    }
  };

  const getCategoryTypeLabel = (type: CategoryType) => {
    const labels = {
      [CategoryType.INCOME]: 'Receita',
      [CategoryType.EXPENSE]: 'Despesa',
    };
    return labels[type];
  };

  const getCategoryTypeColor = (type: CategoryType) => {
    const colors = {
      [CategoryType.INCOME]: 'success',
      [CategoryType.EXPENSE]: 'error',
    };
    return colors[type];
  };

  const getCategoryIcon = (category: Category) => {
    // Aqui você pode implementar lógica para mostrar ícones baseados no campo icon
    return <CategoryIcon />;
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
            Categorias
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Organize suas receitas e despesas por categoria
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
        >
          Nova Categoria
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {categories.map((category) => (
          <Grid item xs={12} sm={6} md={4} key={category.id}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                  <Box display="flex" alignItems="center" gap={2}>
                    <Avatar
                      sx={{
                        bgcolor: category.color || 'primary.main',
                        width: 40,
                        height: 40,
                      }}
                    >
                      {getCategoryIcon(category)}
                    </Avatar>
                    <Typography variant="h6" component="div">
                      {category.name}
                    </Typography>
                  </Box>
                  <Box>
                    <IconButton
                      size="small"
                      onClick={() => handleOpenDialog(category)}
                      color="primary"
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDelete(category)}
                      color="error"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </Box>

                <Chip
                  label={getCategoryTypeLabel(category.categoryType)}
                  color={getCategoryTypeColor(category.categoryType) as any}
                  size="small"
                  sx={{ mb: 2 }}
                />

                {category.description && (
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {category.description}
                  </Typography>
                )}

                <Typography variant="caption" color="text.secondary" display="block">
                  Criada em: {new Date(category.createdAt).toLocaleDateString('pt-BR')}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}

        {categories.length === 0 && (
          <Grid item xs={12}>
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <CategoryIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  Nenhuma categoria cadastrada
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Crie categorias para organizar suas receitas e despesas
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => handleOpenDialog()}
                >
                  Criar Primeira Categoria
                </Button>
              </CardContent>
            </Card>
          </Grid>
        )}
      </Grid>

      {/* Dialog para criar/editar categoria */}
      <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingCategory ? 'Editar Categoria' : 'Nova Categoria'}
        </DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogContent>
            <TextField
              {...register('name', {
                required: 'Nome da categoria é obrigatório',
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
              label="Nome da categoria"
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
              {...register('categoryType', {
                required: 'Tipo da categoria é obrigatório',
              })}
              margin="normal"
              required
              fullWidth
              select
              label="Tipo da categoria"
              error={!!errors.categoryType}
              helperText={errors.categoryType?.message}
            >
              {Object.values(CategoryType).map((type) => (
                <MenuItem key={type} value={type}>
                  {getCategoryTypeLabel(type)}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              {...register('color')}
              margin="normal"
              fullWidth
              label="Cor (hexadecimal)"
              placeholder="#1976d2"
              error={!!errors.color}
              helperText={errors.color?.message || 'Exemplo: #1976d2'}
            />

            <TextField
              {...register('icon')}
              margin="normal"
              fullWidth
              label="Ícone"
              placeholder="category"
              error={!!errors.icon}
              helperText={errors.icon?.message || 'Nome do ícone (opcional)'}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>
              Cancelar
            </Button>
            <Button type="submit" variant="contained">
              {editingCategory ? 'Atualizar' : 'Criar'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default Categories;
