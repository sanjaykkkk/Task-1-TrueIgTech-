import { apiClient } from './apiClient.js';

export const userService = {
  async getProfile(id) {
    const path = id === 'me' ? '/users/me' : `/users/${id}`;
    const { data } = await apiClient.get(path);
    return data;
  },
  async search(query) {
    const { data } = await apiClient.get('/users/search', { params: { q: query } });
    return data;
  },
  async follow(id) {
    const { data } = await apiClient.post(`/users/${id}/follow`);
    return data;
  },
  async unfollow(id) {
    const { data } = await apiClient.post(`/users/${id}/unfollow`);
    return data;
  },
};
