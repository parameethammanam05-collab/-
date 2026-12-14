import { useState } from 'react';
import { CakeSlice } from 'lucide-react';
import { IllustrationKey } from '../types/bakery';

interface PatisserieVisualProps {
  image?: string;
  illustration?: IllustrationKey;
  alt: string;
  className?: string;
  imgClassName?: string;
}

function StudioIllustration({ kind, title }: { kind: IllustrationKey; title: string }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-stone-100 p-6 select-none">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.9) 0%, rgba(231,229,228,0.4) 60%, rgba(214,211,209,0.25) 100%)',
        }}
      />
      {kind === 'matcha-basque' && (
        <svg viewBox="0 0 240 160" className="relative z-10 h-32 w-48" aria-label={title}>
          <ellipse cx="120" cy="128" rx="76" ry="14" fill="#E7E5E4" />
          <ellipse cx="120" cy="124" rx="70" ry="11" fill="#FAFAF9" stroke="#D6D3D1" strokeWidth="1.5" />
          <path d="M68 78 C68 62, 172 62, 172 78 L166 115 C166 123, 74 123, 74 115 Z" fill="#4D7C5D" />
          <ellipse cx="120" cy="77" rx="52" ry="15" fill="#3F624D" />
          <ellipse cx="120" cy="75" rx="44" ry="11" fill="#659272" opacity="0.55" />
          <path d="M100 66 Q120 58 140 66" fill="none" stroke="#293E31" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="114" cy="72" r="4" fill="#ECFDF5" opacity="0.7" />
        </svg>
      )}
      {kind === 'shio-pan' && (
        <svg viewBox="0 0 240 160" className="relative z-10 h-32 w-48" aria-label={title}>
          <ellipse cx="120" cy="126" rx="82" ry="14" fill="#E7E5E4" />
          <rect x="44" y="108" width="152" height="12" rx="6" fill="#FAFAF9" stroke="#D6D3D1" strokeWidth="1.5" />
          <path
            d="M66 105 C64 82, 92 66, 120 66 C148 66, 176 82, 174 105 C173 111, 67 111, 66 105 Z"
            fill="#D99B52"
          />
          <path d="M88 73 C95 88, 97 98, 96 108" fill="none" stroke="#9A6226" strokeWidth="2" />
          <path d="M120 66 C122 84, 122 98, 120 109" fill="none" stroke="#9A6226" strokeWidth="2" />
          <path d="M150 73 C145 88, 143 98, 144 108" fill="none" stroke="#9A6226" strokeWidth="2" />
          <circle cx="112" cy="78" r="1.8" fill="#FFFBEB" />
          <circle cx="126" cy="82" r="1.8" fill="#FFFBEB" />
          <circle cx="118" cy="87" r="1.5" fill="#FFFBEB" />
          <circle cx="132" cy="77" r="1.5" fill="#FFFBEB" />
        </svg>
      )}
      {kind === 'financier-box' && (
        <svg viewBox="0 0 240 160" className="relative z-10 h-32 w-48" aria-label={title}>
          <rect x="48" y="54" width="144" height="72" rx="4" fill="#F5F5F4" stroke="#D6D3D1" strokeWidth="1.5" />
          <rect x="58" y="64" width="56" height="22" rx="3" fill="#B47B44" />
          <rect x="126" y="64" width="56" height="22" rx="3" fill="#573426" />
          <rect x="58" y="94" width="56" height="22" rx="3" fill="#573426" />
          <circle cx="140" cy="105" r="11" fill="#BE4B66" />
          <circle cx="166" cy="105" r="11" fill="#E7D8C5" stroke="#D6D3D1" strokeWidth="1" />
          <line x1="120" y1="54" x2="120" y2="126" stroke="#881337" strokeWidth="2" opacity="0.65" />
        </svg>
      )}
      {kind === 'thai-tea-coldbrew' && (
        <svg viewBox="0 0 240 160" className="relative z-10 h-32 w-48" aria-label={title}>
          <ellipse cx="120" cy="132" rx="68" ry="10" fill="#E7E5E4" />
          <rect x="76" y="56" width="36" height="72" rx="6" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="1.5" />
          <rect x="79" y="72" width="30" height="53" rx="4" fill="#C96A2B" />
          <rect x="86" y="46" width="16" height="10" rx="2" fill="#44403C" />
          <rect x="128" y="56" width="36" height="72" rx="6" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="1.5" />
          <rect x="131" y="74" width="30" height="51" rx="4" fill="#6F4E37" />
          <rect x="131" y="68" width="30" height="12" rx="2" fill="#F5F5F4" />
          <rect x="138" y="46" width="16" height="10" rx="2" fill="#44403C" />
        </svg>
      )}
      <span className="relative z-10 mt-2 text-xs tracking-wide text-stone-500">
        Kaem Bakery Kitchen Studio
      </span>
    </div>
  );
}

export function PatisserieVisual({
  image,
  illustration,
  alt,
  className = '',
  imgClassName = '',
}: PatisserieVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (illustration && (!image || hasError)) {
    return (
      <div className={`overflow-hidden bg-stone-100 ${className}`}>
        <StudioIllustration kind={illustration} title={alt} />
      </div>
    );
  }

  if (!image || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-stone-100 p-6 text-stone-500 ${className}`}
      >
        <CakeSlice className="mb-2 h-8 w-8 stroke-[1.5] text-stone-400" />
        <span className="text-center text-xs font-medium text-stone-600">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-stone-100 ${className}`}>
      <img
        src={image}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
