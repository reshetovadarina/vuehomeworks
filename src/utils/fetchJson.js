// [Vue Query — Завдання 2]: Функція fetchJson з підтримкою скасування (signal) та перевіркою response.ok
export async function fetchJson(url, signal) {
  const response = await fetch(url, { signal });

  // Якщо статус відповіді не 200-299 — примусово кидаємо помилку для useQuery
  if (!response.ok) {
    throw new Error(`Помилка HTTP: ${response.status} ${response.statusText}`);
  }

  return response.json();
}
