import { useCallback, useEffect, useRef } from 'react';
import { useSiteAuth } from '@/shared/auth/AuthProvider';
import { LegacyPage, type LegacyRender } from '@/shared/legacy/LegacyPage';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { mountAdminConsole } from '../legacy/index.js';
import { withAssets } from '../styles';
import adminHtml from '../legacy/fragments/admin.html?raw';

const ADMIN_HTML = withAssets(adminHtml);

/**
 * AIGoPath's accounts, at /programming/accounts: the original admin console
 * (results dashboard, users, activity log) for AIGoPath's own accounts. The
 * API enforces the administrator role on every call; hiding this page from
 * students is presentation, not security.
 */
export default function AdminConsolePage() {
  useDocumentTitle('Accounts · Programming');
  const { user, logout, client } = useSiteAuth('programming');
  const userRef = useRef(user);

  useEffect(() => {
    userRef.current = user;
  }, [user]);

  const render = useCallback<LegacyRender>((container, legacy) => {
    mountAdminConsole(container, {
      ...legacy,
      api: client.legacy,
      user: userRef.current,
      logout,
      loginPath: '/programming/login',
    });
  }, [client, logout]);

  return (
    <>
      <h1 className="sr-only">AIGoPath accounts</h1>
      <LegacyPage html={ADMIN_HTML} render={render} bodyClass="admin-body" />
    </>
  );
}
