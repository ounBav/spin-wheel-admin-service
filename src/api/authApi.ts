import client from './client';

export const login = async (username: string, password: string) => {
  const response = await client.post('/auth/login', { username, password });
  const { accessToken, refreshToken } = response.data;
  // Save token for future requests
  localStorage.setItem('accessToken', accessToken);
  localStorage.setItem('refreshToken', refreshToken);
  return response.data;
};
