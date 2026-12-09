import axios from "axios";

export const TOKEN_KEY = "token";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    if (!err.response) {
      return "Sunucuya ulaşılamadı.";
    }
    const { status, data } = err.response;
    if (status === 401) {
      return "Giriş yapmalısınız.";
    }
    if (status === 403) {
      return "Bu etkinlik size ait değil.";
    }
    if (status === 404) {
      return "Kayıt bulunamadı.";
    }
    const serverMessage =
      typeof data === "object" &&
      data !== null &&
      "error" in data &&
      typeof (data as { error?: { message?: unknown } }).error?.message === "string"
        ? (data as { error: { message: string } }).error.message
        : null;
    return serverMessage ?? "Bir hata oluştu.";
  }
  if (err instanceof Error) {
    return err.message;
  }
  return "Bir hata oluştu.";
}

export default api;
