import axios from 'axios';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/auth';
import {
  PRODUCT_CATEGORY_OPTIONS,
  type ProductCategory,
} from '../../protocols';
import { productsService } from '../../services';
import {
  Actions,
  Card,
  FieldGroup,
  Hint,
  Input,
  Label,
  Message,
  PageContainer,
  PreviewImage,
  Select,
  SubmitButton,
  Subtitle,
  TextArea,
  Title,
} from '../AdminPage/style';
import {
  CurrentImageLabel,
  ImageChoiceGroup,
  ImageChoiceOption,
  SecondaryButton,
} from './style';

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { message?: string } | undefined;
    if (data?.message) return data.message;
    if (error.response?.status === 401) return 'Sessão expirada. Faça login novamente.';
    if (error.response?.status === 403) return 'Acesso negado. Apenas administradores.';
    if (error.response?.status === 404) return 'Produto não encontrado.';
  }
  return 'Não foi possível salvar as alterações. Verifique os dados.';
}

export default function AdminEditProductPage() {
  const { id } = useParams();
  const productId = Number(id);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [type, setType] = useState<ProductCategory>('snacks');
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState('');
  const [currentImageUrl, setCurrentImageUrl] = useState('');
  const [changeImage, setChangeImage] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleAuthError = useCallback(
    (err: unknown) => {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        logout();
        navigate('/login', { replace: true });
        return true;
      }
      return false;
    },
    [logout, navigate],
  );

  useEffect(() => {
    if (!Number.isInteger(productId) || productId <= 0) {
      setLoading(false);
      setError('Produto inválido.');
      return;
    }

    let isMounted = true;

    async function loadProduct() {
      setLoading(true);
      setError('');
      setLoaded(false);
      try {
        const product = await productsService.getProductById(productId);
        if (!isMounted) return;
        setName(product.name);
        setType(product.type);
        setPrice(product.price);
        setDescription(product.description);
        setCurrentImageUrl(product.imageUrl?.trim() ?? '');
        setLoaded(true);
      } catch (err) {
        if (!isMounted) return;
        if (handleAuthError(err)) return;
        setError(getErrorMessage(err));
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    void loadProduct();

    return () => {
      isMounted = false;
    };
  }, [handleAuthError, productId]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function handleImageChoice(wantChange: boolean) {
    setChangeImage(wantChange);
    setError('');
    setSuccess('');
    if (!wantChange) {
      setImageFile(null);
      setPreviewUrl((previous) => {
        if (previous) URL.revokeObjectURL(previous);
        return '';
      });
    }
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

    if (changeImage && !imageFile) {
      setError('Selecione uma nova imagem ou escolha manter a atual.');
      return;
    }

    setSaving(true);

    try {
      const updated = await productsService.updateProduct(productId, {
        name: name.trim(),
        price: Number(price),
        description: description.trim(),
        type,
        ...(changeImage && imageFile ? { image: imageFile } : {}),
      });

      setName(updated.name);
      setType(updated.type);
      setPrice(updated.price);
      setDescription(updated.description);
      setCurrentImageUrl(updated.imageUrl?.trim() ?? '');
      setChangeImage(false);
      setImageFile(null);
      setPreviewUrl((previous) => {
        if (previous) URL.revokeObjectURL(previous);
        return '';
      });
      setSuccess('Produto atualizado com sucesso.');
    } catch (err) {
      if (handleAuthError(err)) return;
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  const formDisabled = !loaded;

  return (
    <PageContainer>
      <Card onSubmit={handleSubmit}>
        <Title>Editar produto</Title>
        <Subtitle>Altere nome, categoria, preço, descrição e, se quiser, a imagem.</Subtitle>

        {loading ? <Message $variant="success">Carregando produto...</Message> : null}

        {!loading ? (
          <>
            <FieldGroup>
              <Label htmlFor="name">Nome</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                disabled={formDisabled}
              />
            </FieldGroup>

            <FieldGroup>
              <Label htmlFor="type">Categoria</Label>
              <Select
                id="type"
                value={type}
                onChange={(e) => setType(e.target.value as ProductCategory)}
                disabled={formDisabled}
              >
                {PRODUCT_CATEGORY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>
            </FieldGroup>

            <FieldGroup>
              <Label htmlFor="price">Preço (R$)</Label>
              <Input
                id="price"
                type="number"
                min="0"
                step="0.01"
                value={price || ''}
                onChange={(e) => setPrice(Number(e.target.value))}
                required
                disabled={formDisabled}
              />
            </FieldGroup>

            <FieldGroup>
              <Label htmlFor="description">Descrição</Label>
              <TextArea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                disabled={formDisabled}
              />
            </FieldGroup>

            <FieldGroup>
              <CurrentImageLabel>Imagem atual</CurrentImageLabel>
              {currentImageUrl ? (
                <PreviewImage src={currentImageUrl} alt={name || 'Produto'} />
              ) : (
                <Hint>Este produto ainda não tem imagem.</Hint>
              )}
            </FieldGroup>

            <FieldGroup>
              <Label as="span">Deseja alterar a imagem?</Label>
              <ImageChoiceGroup>
                <ImageChoiceOption>
                  <input
                    type="radio"
                    name="change-image"
                    checked={!changeImage}
                    onChange={() => handleImageChoice(false)}
                    disabled={formDisabled}
                  />
                  Manter imagem atual
                </ImageChoiceOption>
                <ImageChoiceOption>
                  <input
                    type="radio"
                    name="change-image"
                    checked={changeImage}
                    onChange={() => handleImageChoice(true)}
                    disabled={formDisabled}
                  />
                  Sim, enviar nova imagem
                </ImageChoiceOption>
              </ImageChoiceGroup>
            </FieldGroup>

            {changeImage ? (
              <FieldGroup>
                <Label htmlFor="image">Nova imagem</Label>
                <Input
                  id="image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={(e) => handleImageChange(e.target.files)}
                  required
                />
                <Hint>JPEG, PNG, WEBP ou GIF. A nova imagem será enviada para o Cloudinary.</Hint>
                {previewUrl ? <PreviewImage src={previewUrl} alt="Pré-visualização" /> : null}
              </FieldGroup>
            ) : null}

            {error ? <Message $variant="error">{error}</Message> : null}
            {success ? <Message $variant="success">{success}</Message> : null}

            <Actions>
              <SubmitButton type="submit" disabled={saving || formDisabled}>
                {saving ? 'Salvando...' : 'Salvar alterações'}
              </SubmitButton>
              <SecondaryButton type="button" onClick={() => navigate('/admin/cardapio')}>
                Voltar ao cardápio
              </SecondaryButton>
            </Actions>
          </>
        ) : null}
      </Card>
    </PageContainer>
  );
}
