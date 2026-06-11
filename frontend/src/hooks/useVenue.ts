/**
 * Hook simple para obtener el venue activo
 * (por ahora mock / fijo)
 *
 * Luego se puede:
 * - leer de auth
 * - leer de contexto
 * - leer de selector UI
 */
export function useVenue() {
  // 🔧 MVP: venue fijo
  const venueId = "f7254531-337c-4e57-8943-0a65cfc17a9d";

  return {
    venueId,
  };
}
