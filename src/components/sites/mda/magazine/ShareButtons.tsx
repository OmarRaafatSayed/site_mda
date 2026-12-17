"use client";

import { Share2, Link as LinkIcon, MessageCircle } from "lucide-react";
import { toast } from "sonner";

interface ShareButtonsProps {
  article: {
    titleAr: string;
    slug: string | null;
    id: string;
  };
}

export function ShareButtons({ article }: ShareButtonsProps) {
  const articleSlug = article.slug || article.id;
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareText = article.titleAr;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success("تم نسخ الرابط!");
    } catch (err) {
      toast.error("فشل نسخ الرابط");
    }
  };

  const shareToWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`;
    window.open(url, "_blank");
  };

  const shareToFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    window.open(url, "_blank");
  };

  const shareToTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-[#6B7280] font-[Shubbak] text-sm font-bold mr-2">شارك:</span>
      <button
        onClick={shareToWhatsApp}
        className="p-2 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white transition-colors"
        aria-label="Share on WhatsApp"
      >
        <MessageCircle className="w-4 h-4" />
      </button>
      <button
        onClick={shareToFacebook}
        className="p-2 rounded-full bg-[#1877F2] hover:bg-[#1565C0] text-white transition-colors"
        aria-label="Share on Facebook"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      </button>
      <button
        onClick={shareToTwitter}
        className="p-2 rounded-full bg-[#1DA1F2] hover:bg-[#0C85D0] text-white transition-colors"
        aria-label="Share on Twitter"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      </button>
      <button
        onClick={copyToClipboard}
        className="p-2 rounded-full bg-[#6B7280] hover:bg-[#4B5563] text-white transition-colors"
        aria-label="Copy link"
      >
        <LinkIcon className="w-4 h-4" />
      </button>
    </div>
  );
}
