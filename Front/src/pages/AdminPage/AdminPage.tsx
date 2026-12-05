import axios from 'axios';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../../components/Header/Header';
import { useAuth } from '../../context/auth';
import type { CreateProductPayload, ProductCategory } from '../../protocols';
import { PRODUCT_CATEGORY_OPTIONS } from '../../protocols';
import { productsService } from '../../services';
import {
  Actions,
  Card,
  FieldGroup,
  Hint,
  Input,
  Label,
  Message,
  NavLinks,
  PageContainer,
  PreviewImage,
  SecondaryButton,
  Select,
  SubmitButton,
  Subtitle,
  TextArea,
  TextLink,
  Title,
} from './style';

type FormState = Omit<CreateProductPayload, 'image'>;

const EMPTY_FORM: FormState = {
  name: '',
  price: 0,
  description: '',
  type: 'snacks',
};

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { message?: string } | undefined;
    if (data?.message) return data.message;
    if (error.response?.status === 401) return 'Sessão expirada. Faça login novamente.';
    if (error.response?.status === 403) return 'Acesso negado. Apenas administradores.';
  }
  return 'Não foi possível salvar o produto. Verifique os dados.';
}

export default function AdminPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  function updateField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleImageChange(fileList: FileList | null) {
    const file = fileList?.[0] ?? null;
    setImageFile(file);
    setPreviewUrl((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return file ? URL.createObjectURL(file) : '';
    });
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!imageFile) {
      setError('Selecione uma imagem para o produto.');
      return;
    }

    setLoading(true);

    const payload: CreateProductPayload = {
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      image: imageFile,
    };

    try {
      await productsService.createProduct(payload);
      setSuccess(
        `"${payload.name}" cadastrado (oculto). Libere a exibição em Gerenciar cardápio.`,
      );
      setForm({ ...EMPTY_FORM, type: form.type });
      setImageFile(null);
      setPreviewUrl((previous) => {
        if (previous) URL.revokeObjectURL(previous);
        return '';
      });
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        logout();
        navigate('/login', { replace: true });
        return;
      }
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <>
      <Header />
      <PageContainer>
        <Card onSubmit={handleSubmit}>
          <Title>Novo item no cardápio</Title>
          <Subtitle>Preencha os dados do produto</Subtitle>

          <FieldGroup>
            <Label htmlFor="name">Nome</Label>
            <Input
              id="name"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              required
            />
          </FieldGroup>

          <FieldGroup>
            <Label htmlFor="price">Preço (R$)</Label>
            <Input
              id="price"
              type="number"
              min="0"
              step="0.01"
              value={form.price || ''}
              onChange={(e) => updateField('price', Number(e.target.value))}
              required
            />
          </FieldGroup>

          <FieldGroup>
            <Label htmlFor="type">Categoria</Label>
            <Select
              id="type"
              value={form.type}
              onChange={(e) => updateField('type', e.target.value as ProductCategory)}
            >
              {PRODUCT_CATEGORY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </FieldGroup>

          <FieldGroup>
            <Label htmlFor="description">Descrição</Label>
            <TextArea
              id="description"
              value={form.description}
              onChange={(e) => updateField('description', e.target.value)}
              required
            />
          </FieldGroup>

          <FieldGroup>
            <Label htmlFor="image">Imagem do produto</Label>
            <Input
              id="image"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={(e) => handleImageChange(e.target.files)}
              required
            />
            <Hint>JPEG, PNG, WEBP ou GIF. A imagem será enviada para o Cloudinary.</Hint>
            {previewUrl ? <PreviewImage src={previewUrl} alt="Pré-visualização" /> : null}
          </FieldGroup>

          {error ? <Message $variant="error">{error}</Message> : null}
          {success ? <Message $variant="success">{success}</Message> : null}

          <Actions>
            <SubmitButton type="submit" disabled={loading}>
              {loading ? 'Salvando...' : 'Adicionar ao cardápio'}
            </SubmitButton>
            <SecondaryButton type="button" onClick={handleLogout}>
              Sair
            </SecondaryButton>
          </Actions>

          <NavLinks>
            <TextLink as={Link} to="/admin/cardapio">
              Gerenciar cardápio
            </TextLink>
            <TextLink as={Link} to="/">
              Ver cardápio do cliente
            </TextLink>
          </NavLinks>
        </Card>
      </PageContainer>
    </>
  );
}
