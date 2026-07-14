import { apiFetch } from '../client';

export const deleteCar = async (carId: string): Promise<void> => {
  const response = await apiFetch(`/api/cars/${carId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Eroare la ștergerea mașinii.');
  }
};