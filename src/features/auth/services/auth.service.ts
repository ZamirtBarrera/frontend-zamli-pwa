// src/features/auth/services/auth.service.ts

import { api } from "../../../lib/api";

type LoginPayload = {
  email: string;
  password: string;
};

// 1. Definimos el tipo de respuesta que REALMENTE envía el backend
type BackendLoginResponse = {
  accessToken: string; // <-- El nombre correcto
  user: Record<string, unknown>;
};

export const loginRequest = async ({ email, password }: LoginPayload) => {
  // 2. Le decimos a 'api.post' que esperamos la respuesta del backend
  const { data } = await api.post<BackendLoginResponse>("/auth/login", {
    email,
    password,
  });

  // 3. ¡ESTA ES LA TRADUCCIÓN!
  // Devolvemos el objeto que el resto de la app (el store) espera,
  // mapeando 'accessToken' a 'token'.
  return {
    token: data.accessToken,
    user: data.user,
  };
};
