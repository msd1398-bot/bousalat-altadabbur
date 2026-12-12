import { useEffect, useState } from 'react';
import { Share2, Check } from 'lucide-react';

const SHARE_TITLE = 'بوصلة التدبّر';
const SHARE_TEXT = 'تطبيق بوصلة التدبّر: قرآن، أذكار، أدعية، ومواقيت الصلاة';

/** Shares the app's own URL: native share sheet when available, otherwise copies the link. */
export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const handleShare = async () => {
    const url = window.location.origin + '/';

    if (navigator.share) {
      try {
        await navigator.share({ title: SHARE_TITLE, text: SHARE_TEXT, url });
        return;
      } catch (err) {
        // User closed the share sheet: do nothing.
        if (err instanceof DOMException && err.name === 'AbortError') return;
        // Any other failure: fall through to copying the link.
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Last resort (e.g. clipboard blocked): let the user copy it by hand.
      window.prompt('انسخ رابط التطبيق:', url);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={handleShare}
        className="p-2 rounded-lg bg-green-800 hover:bg-green-700 text-white transition-all duration-300 shadow-lg hover:scale-105"
        aria-label="مشاركة التطبيق"
        title="مشاركة التطبيق"
      >
        {copied ? <Check className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
      </button>
      {copied && (
        <span
          role="status"
          className="absolute top-full mt-2 right-0 whitespace-nowrap rounded-lg bg-green-900 text-white text-sm px-3 py-1 shadow-lg"
          style={{ fontFamily: 'Traditional Arabic, Arial' }}
        >
          تم نسخ الرابط
        </span>
      )}
    </div>
  );
}
