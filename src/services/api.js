// nexcrm-pro/src/services/api.js
// ─────────────────────────────────────────────────────────────
//  Central API service - all backend calls go through here
//  Replace mockData.js usage with these functions
// ─────────────────────────────────────────────────────────────

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// ── HELPER: make authenticated requests ──────────────────────
async function request(endpoint, options = {}) {
  const token = localStorage.getItem('nexcrm_token');
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, config);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Request failed');
  }
  return data;
}

const get    = (url)          => request(url);
const post   = (url, body)    => request(url, { method: 'POST',   body: JSON.stringify(body) });
const put    = (url, body)    => request(url, { method: 'PUT',    body: JSON.stringify(body) });
const patch  = (url, body={}) => request(url, { method: 'PATCH',  body: JSON.stringify(body) });
const del    = (url)          => request(url, { method: 'DELETE' });

// ════════════════════════════════════════════════════════════════
//  AUTH
// ════════════════════════════════════════════════════════════════
export const authAPI = {
  login:    (email, password) => post('/auth/login',    { email, password }),
  register: (data)            => post('/auth/register', data),
  me:       ()                => get('/auth/me'),
};

// ════════════════════════════════════════════════════════════════
//  CONTACTS
// ════════════════════════════════════════════════════════════════
export const contactsAPI = {
  getAll:  (params = {}) => get(`/contacts?${new URLSearchParams(params)}`),
  getOne:  (id)          => get(`/contacts/${id}`),
  create:  (data)        => post('/contacts', data),
  update:  (id, data)    => put(`/contacts/${id}`, data),
  remove:  (id)          => del(`/contacts/${id}`),
};

// ════════════════════════════════════════════════════════════════
//  DEALS
// ════════════════════════════════════════════════════════════════
export const dealsAPI = {
  getAll:          (params = {}) => get(`/deals?${new URLSearchParams(params)}`),
  getOne:          (id)          => get(`/deals/${id}`),
  getPipeline:     ()            => get('/deals/pipeline'),
  create:          (data)        => post('/deals', data),
  update:          (id, data)    => put(`/deals/${id}`, data),
  moveStage:       (id, stage)   => put(`/deals/${id}`, { stage }),
  remove:          (id)          => del(`/deals/${id}`),
};

// ════════════════════════════════════════════════════════════════
//  ACTIVITIES
// ════════════════════════════════════════════════════════════════
export const activitiesAPI = {
  getAll:  (params = {}) => get(`/activities?${new URLSearchParams(params)}`),
  create:  (data)        => post('/activities', data),
  toggle:  (id)          => patch(`/activities/${id}/toggle`),
  remove:  (id)          => del(`/activities/${id}`),
};

// ════════════════════════════════════════════════════════════════
//  EMAILS
// ════════════════════════════════════════════════════════════════
export const emailsAPI = {
  getAll:   (params = {}) => get(`/emails?${new URLSearchParams(params)}`),
  send:     (data)        => post('/emails', data),
  markRead: (id)          => patch(`/emails/${id}/read`),
};

// ════════════════════════════════════════════════════════════════
//  REMINDERS
// ════════════════════════════════════════════════════════════════
export const remindersAPI = {
  getAll:  (params = {}) => get(`/reminders?${new URLSearchParams(params)}`),
  create:  (data)        => post('/reminders', data),
  toggle:  (id)          => patch(`/reminders/${id}/toggle`),
  remove:  (id)          => del(`/reminders/${id}`),
};

// ── TOKEN HELPERS ─────────────────────────────────────────────
export const tokenUtils = {
  save:   (token) => localStorage.setItem('nexcrm_token', token),
  get:    ()      => localStorage.getItem('nexcrm_token'),
  remove: ()      => localStorage.removeItem('nexcrm_token'),
};
