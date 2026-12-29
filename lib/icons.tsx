import {
  CheckCircle2,
  Clock,
  Droplets,
  FileText,
  Hammer,
  Home,
  LayoutGrid,
  MapPin,
  Phone,
  ShieldCheck,
  Wrench,
  type LucideProps,
} from 'lucide-react';
import type { IconKey } from '@/Constants/data';

export function BrandIcon({ name, ...props }: { name: IconKey } & LucideProps) {
  switch (name) {
    case 'roofing':
      return <Home {...props} />;
    case 'repair':
      return <Wrench {...props} />;
    case 'guttering':
      return <Droplets {...props} />;
    case 'maintenance':
      return <Hammer {...props} />;
    case 'loft':
      return <LayoutGrid {...props} />;
    case 'extension':
      return <Home {...props} />;
    case 'location':
      return <MapPin {...props} />;
    case 'document':
      return <FileText {...props} />;
    case 'wrench':
      return <Wrench {...props} />;
    case 'phone':
      return <Phone {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'home':
      return <Home {...props} />;
    case 'check':
      return <CheckCircle2 {...props} />;
    case 'clock':
      return <Clock {...props} />;
    default:
      return <CheckCircle2 {...props} />;
  }
}
