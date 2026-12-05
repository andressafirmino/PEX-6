import axios from 'axios';
import type { AdminMenuItemType, AdminMenuType } from '../../protocols';

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { message?: string } | undefined;
    if (data?.message) return data.message;
    if (error.response?.status === 401) return 'Sessão expirada. Faça login novamente.';
    if (error.response?.status === 403) return 'Acesso negado. Apenas administradores.';
  }
  return 'Não foi possível atualizar a visibilidade.';
}

export function flattenMenu(menu: AdminMenuType): AdminMenuItemType[] {
  return [...menu.snacks, ...menu.drinks, ...menu.desserts];
}
