import axios from 'axios';
import { getApiUrl } from './env';

export const api = axios.create({
  baseURL: getApiUrl(),
});

export function setAuthToken(token: string | null) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}
