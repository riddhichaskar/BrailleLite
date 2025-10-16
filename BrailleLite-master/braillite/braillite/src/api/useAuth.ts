// src/hooks/useAuth.ts
import { useState, useEffect } from 'react';
import { API_BASE_URL } from '@/api/config';

export const useAuth = () => {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const fetchProfile = async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/users/myProfile`, {
                method: 'GET',
                credentials: 'include', // send cookie
            });
            if (res.ok) {
                const data = await res.json();
                setUser(data);
            } else {
                setUser(null);
            }
        } catch {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const logout = async () => {
        await fetch(`${API_BASE_URL}/logout`, {
            method: 'POST',
            credentials: 'include',
        });
        setUser(null);
    };

    return { user, loading, fetchProfile, logout };
};
