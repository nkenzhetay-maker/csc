import { Cookie } from 'lucide-react';
import LegalPage from '../components/LegalPage';

export default function CookiePolicy() {
  return <LegalPage doc="cookie" titleKey="cookiepolicy.title" icon={<Cookie size={24} />} />;
}
