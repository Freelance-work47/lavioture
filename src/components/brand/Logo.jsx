import { cn } from '@/lib/utils';
import { assetUrl } from '@/lib/assets';

const LOGO_URL = assetUrl('images/lavioture/lavoiture-logo.png');

export default function Logo({ className = '', size = 'md' }) {
  return (
    <span className={cn('inline-flex items-center', className)}>
      <img
        src={LOGO_URL}
        alt="LAVOITURE — Detailing, Wash, Protection"
        className={cn('w-auto object-contain', size === 'sm' ? 'h-9' : 'h-12')}
      />
    </span>
  );
}
