import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useAuth } from '../contexts/AuthContext';

export const OAuthSuccessPage = () => {
  const [search] = useSearchParams();
  const navigate = useNavigate();
  const { loginWithToken } = useAuth();

  useEffect(() => {
    const token = search.get('token');
    if (!token) return navigate('/login');

    localStorage.setItem('token', token);
    apiRequest('/auth/me')
      .then((result) => {
        loginWithToken(token, result.user);
        navigate('/');
      })
      .catch(() => navigate('/login'));
  }, [search, navigate, loginWithToken]);

  return <p className="p-8 text-yellow-300">Finalizing Google sign-in...</p>;
};
