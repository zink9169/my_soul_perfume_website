import { useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { setAuthToken } from '../services/api';

export const useAuthToken = () => {
  const { getAccessTokenSilently, isAuthenticated } = useAuth0();

  useEffect(() => {
    const getToken = async () => {
      try {
        if (isAuthenticated) {
          const token = await getAccessTokenSilently();
          setAuthToken(token);
        } else {
          setAuthToken(null);
        }
      } catch (error) {
        console.error('Error getting access token:', error);
        setAuthToken(null);
      }
    };

    getToken();
  }, [getAccessTokenSilently, isAuthenticated]);

  return { isAuthenticated };
}; 