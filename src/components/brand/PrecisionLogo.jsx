import { cn } from '@/lib/utils';
import { assetUrl } from '@/lib/assets';

const PRECISION_URL = assetUrl('images/lavioture/precision-logo.png');

/** Precision — Paint Protection Film lockup. */
export default function PrecisionLogo({ className = '', size = 'md' }) {
  return (
    <span className={cn('inline-flex items-center', className)}>
      <img
        src={PRECISION_URL}
        alt="Precision — Paint Protection Film"
        className={cn('w-auto object-contain', size === 'sm' ? 'h-6' : 'h-9')}
      />
    </span>
  );
}