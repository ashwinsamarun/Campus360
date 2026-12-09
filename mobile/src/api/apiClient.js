/**
 * Lumos Centralized REST API Client
 * Configured for future integration with Python Flask REST API + MongoDB.
 * Manages request interceptors, authorization headers, and mock responses.
 */

import { storageService } from '../services/storageService';

// Target Flask backend endpoint (configurable via ENV or settings)
export const API_BASE_URL = 'http://10.0.2.2:5000/api/v1'; // Default Android emulator localhost

class ApiClient {
  constructor(baseUrl = API_BASE_URL) {
    this.baseUrl = baseUrl;
    this.isLiveBackend = false; // Set to true when Flask REST API server is connected
  }

  async getHeaders() {
    const session = await storageService.getSession();
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };
    if (session?.token) {
      headers['Authorization'] = `Bearer ${session.token}`;
    }
    return headers;
  }

  async request(endpoint, options = {}) {
    if (!this.isLiveBackend) {
      // In offline/mock mode, return null to trigger mock provider
      return null;
    }

    try {
      const headers = await this.getHeaders();
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers: {
          ...headers,
          ...options.headers,
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.warn(`[API Client] Error on ${endpoint}:`, error.message);
      throw error;
    }
  }

  get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  }

  post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }
}

export const apiClient = new ApiClient();
