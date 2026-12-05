import { ApplicationError } from '@/protocols';

export function notFoundError(message = 'Recurso não encontrado.'): ApplicationError {
  return {
    name: 'NotFoundError',
    message,
  };
}
