import { FileText } from 'lucide-react';
import LegalPage from '../components/LegalPage';

export default function TermsOfUse() {
  return <LegalPage doc="terms" titleKey="terms.title" icon={<FileText size={24} />} />;
}
