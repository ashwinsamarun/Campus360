import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  AUTH_TOKEN: '@lumos_auth_token',
  USER_SESSION: '@lumos_user_session',
  ACTIVE_ROLE: '@lumos_active_role',
  SESSION_EXPIRY: '@lumos_session_expiry',
  THEME_MODE: '@lumos_theme_mode',
  TRUST_DEVICE: '@lumos_trust_device',
};

export const storageService = {
  /**
   * Save authentication session
   * @param {Object} session - { token, user, role, expiresAt }
   */
  async saveSession(session) {
    try {
      if (session.token) {
        await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, session.token);
      }
      if (session.user) {
        await AsyncStorage.setItem(STORAGE_KEYS.USER_SESSION, JSON.stringify(session.user));
      }
      if (session.role) {
        await AsyncStorage.setItem(STORAGE_KEYS.ACTIVE_ROLE, session.role);
      }
      if (session.expiresAt) {
        await AsyncStorage.setItem(STORAGE_KEYS.SESSION_EXPIRY, String(session.expiresAt));
      }
      return true;
    } catch (e) {
      console.warn('Failed to save session to AsyncStorage', e);
      return false;
    }
  },

  /**
   * Restore stored session
   * @returns {Promise<{ token: string|null, user: Object|null, role: string|null }>}
   */
  async getSession() {
    try {
      const [token, userJson, role, expiresAtStr] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN),
        AsyncStorage.getItem(STORAGE_KEYS.USER_SESSION),
        AsyncStorage.getItem(STORAGE_KEYS.ACTIVE_ROLE),
        AsyncStorage.getItem(STORAGE_KEYS.SESSION_EXPIRY),
      ]);

      // Handle expired session safely
      if (expiresAtStr && Number(expiresAtStr) < Date.now()) {
        await this.clearSession();
        return { token: null, user: null, role: null };
      }

      return {
        token: token || null,
        user: userJson ? JSON.parse(userJson) : null,
        role: role || null,
      };
    } catch (e) {
      console.warn('Failed to restore session from AsyncStorage', e);
      return { token: null, user: null, role: null };
    }
  },

  /**
   * Clear active session (Logout)
   */
  async clearSession() {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.AUTH_TOKEN,
        STORAGE_KEYS.USER_SESSION,
        STORAGE_KEYS.ACTIVE_ROLE,
        STORAGE_KEYS.SESSION_EXPIRY,
      ]);
      return true;
    } catch (e) {
      console.warn('Failed to clear session from AsyncStorage', e);
      return false;
    }
  },

  /**
   * Persist active role
   */
  async setActiveRole(role) {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.ACTIVE_ROLE, role);
      return true;
    } catch (e) {
      return false;
    }
  },

  /**
   * Theme mode storage
   */
  async saveTheme(isDark) {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.THEME_MODE, isDark ? 'dark' : 'light');
    } catch (e) {}
  },

  async getTheme() {
    try {
      const mode = await AsyncStorage.getItem(STORAGE_KEYS.THEME_MODE);
      if (mode === null) return null;
      return mode === 'dark';
    } catch (_e) {
      return null;
    }
  },
};
