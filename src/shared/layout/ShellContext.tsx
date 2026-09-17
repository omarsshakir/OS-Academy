import { createContext, useContext } from 'react';

/**
 * What the application shell offers the platform layouts inside it.
 *
 * A platform's navigation needs that platform's own React context
 * (TurkishPath's level ladder needs its progress, for example), so the shell
 * cannot render it. Instead the shell exposes a DOM slot inside the mobile
 * drawer and each platform layout portals its navigation into it — keeping its
 * context while appearing in the shell.
 */
export interface ShellValue {
  /** Navigation area inside the mobile drawer (present only while it is open). */
  drawerSlot: HTMLElement | null;
  drawerOpen: boolean;
  closeDrawer: () => void;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
}

export const ShellContext = createContext<ShellValue>({
  drawerSlot: null,
  drawerOpen: false,
  closeDrawer: () => undefined,
  sidebarCollapsed: false,
  toggleSidebar: () => undefined,
});

export const useShell = () => useContext(ShellContext);
