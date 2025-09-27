export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Add fallback for safety
if (!API_BASE_URL) {
  console.warn('VITE_API_BASE_URL is not defined');
}

export async function login(email, password) {
  console.log('API: login request', { email });
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => null);
  console.log('API: login response', { status: res.status, body: data });
  if (!res.ok) throw { status: res.status, body: data };
  return data;
}

export async function register(userData) {
  const { fullName, email, password } = userData;
  console.log('API: register request', { email, fullName });
  const res = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fullName, email, password }),
  });
  const data = await res.json().catch(() => null);
  console.log('API: register response', { status: res.status, body: data });
  if (!res.ok) throw { status: res.status, body: data };
  return data;
}

export async function registerHealthcare(data) {
  const res = await fetch(`${API_BASE_URL}/healthcare/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function checkBloodAvailability(data) {
  const res = await fetch(`${API_BASE_URL}/blood/availability`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function getUser() {
  const token = localStorage.getItem('auth');
  if (!token) return null;

  const res = await fetch(`${API_BASE_URL}/auth/user`, {
    method: "GET",
    headers: { 
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw { status: res.status, body: data };
  return data;
}

export async function registerDonation(data) {
  const res = await fetch(`${API_BASE_URL}/donation/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

