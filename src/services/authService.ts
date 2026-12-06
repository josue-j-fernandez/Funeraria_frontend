// src/services/authService.ts
import api from "../api/axiosClient";
import axios from "axios";

interface LoginResponse {
  token: string;
  user: {
    id: number;
    usuario: string;
    rol: string;
  };
}

export const AuthService = {
  /**
   * Autentica al usuario mediante POST /users/login.
   * @param usuario Nombre de usuario.
   * @param contrasena Contraseña.
   * @returns Token y datos del usuario.
   */
  login: async (
    usuario: string,
    contrasena: string
  ): Promise<LoginResponse> => {
    try {
      const response = await api.post<LoginResponse>("/users/login", {
        usuario,
        contrasena,
      });

      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response) {
        const backendError = error.response.data?.error;

        if (backendError) {
          throw new Error(backendError, {
            cause: error,
          });
        }

        throw new Error(
          `Fallo en el login (Código ${error.response.status}).`,
          { cause: error }
        );
      }

      throw new Error(
        "Error de conexión a la red. Verifique que el servidor esté activo.",
        { cause: error }
      );
    }
  },
};