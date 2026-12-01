import { Shield } from 'lucide-react';
import LegalPage from '../components/LegalPage';

export default function PrivacyPolicy() {
  return <LegalPage doc="privacy" titleKey="privacy.title" icon={<Shield size={24} />} />;
}
