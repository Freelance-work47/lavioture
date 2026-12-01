import WhatsAppIcon from '@/components/brand/WhatsAppIcon';
import { waLink } from '@/lib/site';
import { useLang } from '@/lib/i18n';

export default function WhatsAppFloat() {
  const { t } = useLang();

  return (
    <a
      href={waLink(t.waMessage)}
      target="_blank"
      rel="noreferrer"
      aria-label={t.float.aria}
      className="group fixed bottom-5 end-5 z-50 flex items-center gap-3"
    >
      <span className="hidden rounded-full border border-white/10 bg-obsidian/90 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-white/75 backdrop-blur-md transition-colors group-hover:text-white sm:block">
        {t.float.chat}
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-[0_10px_30px_-8px_rgba(37,211,102,0.7)] transition-transform duration-300 group-hover:scale-105">
        <WhatsAppIcon className="h-7 w-7 text-white" />
      </span>
    </a>
  );
}