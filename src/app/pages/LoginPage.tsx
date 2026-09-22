import { useSearchParams } from 'react-router-dom';
import SiteLoginPage, { siteOfPath } from './SiteLoginPage';

/**
 * /login — sign in to the one OS Academy account.
 *
 * A link that carries `next` into a course (as the old AIGoPath addresses do)
 * signs in through that course's client, so an old account that belongs to
 * that site alone still signs in, and returns there afterwards.
 */
export default function LoginPage() {
  const [params] = useSearchParams();
  return <SiteLoginPage site={siteOfPath(params.get('next'))} />;
}
