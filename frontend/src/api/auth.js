const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';
async function handleResponse(res) {
    if (!res.ok) {
        let message = 'An error occurred';
        try {
            const body = await res.json();
            message = body.message || body.error || message;
        }
        catch {
            // ignore parse error, use default message
        }
        throw { message, status: res.status };
    }
    return res.json();
}
export async function login(email, password) {
    const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
    });
    return handleResponse(res);
}
export async function register(name, email, password) {
    const res = await fetch(`${API_BASE}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
    });
    return handleResponse(res);
}
export async function getMe(token) {
    const res = await fetch(`${API_BASE}/api/auth/me`, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
    });
    return handleResponse(res);
}
//# sourceMappingURL=auth.js.map