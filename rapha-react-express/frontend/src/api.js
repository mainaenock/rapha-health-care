export async function api(path, data) {
  const response = await fetch(`/api/${path}`, {
    credentials: 'same-origin',
    ...(data === undefined ? {} : {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.success) {
    const message = result?.message || 'The server returned an invalid response.';
    throw Object.assign(new Error(message), { status: response.status });
  }
  return result;
}

export const formData = (form) => Object.fromEntries(new FormData(form));
export const dashboardPath = (role) => `/dashboards/${role}.html`;
