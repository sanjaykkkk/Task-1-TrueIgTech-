import { apiClient } from './apiClient.js';

export const postService = {
  async create(payload) {
    const { data } = await apiClient.post('/posts', payload);
    return data;
  },
  async getById(id) {
    const { data } = await apiClient.get(`/posts/${id}`);
    return data;
  },
  async getFeed() {
    const { data } = await apiClient.get('/posts/feed');
    return data;
  },
  async getByUser(id) {
    const { data } = await apiClient.get(`/posts/user/${id}`);
    return data;
  },
  async like(id) {
    const { data } = await apiClient.post(`/posts/${id}/like`);
    return data;
  },
  async unlike(id) {
    const { data } = await apiClient.post(`/posts/${id}/unlike`);
    return data;
  },
  async comment(id, payload) {
    const { data } = await apiClient.post(`/posts/${id}/comment`, payload);
    return data;
  },
};
