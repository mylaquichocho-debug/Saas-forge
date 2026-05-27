import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { login, register, getMe } from '../api/auth';
const AuthContext = createContext(null);
const TOKEN_KEY = 'saas-forge-auth-token';
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    // Validate stored token on mount
    useEffect(() => {
        const storedToken = localStorage.getItem(TOKEN_KEY);
        if (!storedToken) {
            setIsLoading(false);
            return;
        }
        getMe(storedToken)
            .then((userData) => {
            setUser(userData);
            setToken(storedToken);
        })
            .catch(() => {
            // Token invalid or expired — clear it
            localStorage.removeItem(TOKEN_KEY);
            setToken(null);
            setUser(null);
        })
            .finally(() => setIsLoading(false));
    }, []);
    const handleLogin = useCallback(async (email, password) => {
        setError(null);
        setIsLoading(true);
        try {
            const data = await login(email, password);
            localStorage.setItem(TOKEN_KEY, data.token);
            setToken(data.token);
            setUser(data.user);
        }
        catch (err) {
            const apiErr = err;
            setError(apiErr.message || 'Login failed');
            throw err;
        }
        finally {
            setIsLoading(false);
        }
    }, []);
    const handleRegister = useCallback(async (name, email, password) => {
        setError(null);
        setIsLoading(true);
        try {
            const data = await register(name, email, password);
            localStorage.setItem(TOKEN_KEY, data.token);
            setToken(data.token);
            setUser(data.user);
        }
        catch (err) {
            const apiErr = err;
            setError(apiErr.message || 'Registration failed');
            throw err;
        }
        finally {
            setIsLoading(false);
        }
    }, []);
    const logout = useCallback(() => {
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
        setUser(null);
        setError(null);
    }, []);
    return (<AuthContext.Provider value={{
            user,
            token,
            isLoading,
            isAuthenticated: !!user && !!token,
            login: handleLogin,
            register: handleRegister,
            logout,
            error,
        }}>
      {children}
    </AuthContext.Provider>);
}
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
//# sourceMappingURL=AuthContext.js.map