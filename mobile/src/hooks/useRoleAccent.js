import { useApp } from '../context/AppContext';
import { useTheme } from '../theme/ThemeContext';
import { getRoleAccent } from '../theme/tokens';

/**
 * Returns the Celestial Glass accent tokens for the currently active role.
 */
export function useRoleAccent(overrideRole) {
  const { role } = useApp();
  const { isDark } = useTheme();
  return getRoleAccent(overrideRole || role, isDark);
}

export default useRoleAccent;
