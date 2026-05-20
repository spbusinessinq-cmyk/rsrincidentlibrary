interface ImageData {
  id: string;
  imageUrl: string;
  caption: string;
  credit: string;
  license: string;
  sourceUrl?: string;
  usageNotes?: string;
  sensitiveLevel: 'NEUTRAL' | 'CONTEXTUAL' | 'SENSITIVE';
}

interface Props {
  image: ImageData;
  className?: string;
  aspectRatio?: 'landscape' | 'square' | 'portrait';
}

export function ImageWithCredit({ image, className = '', aspectRatio = 'landscape' }: Props) {
  if (!image.license) {
    return (
      <div className={`bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center ${className}`}>
        <div className="text-center p-4">
          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center mx-auto mb-2">
            <span className="text-slate-400 text-xs">?</span>
          </div>
          <p className="text-xs text-slate-400">Image unavailable — license not confirmed</p>
        </div>
      </div>
    );
  }

  const aspectClass = {
    landscape: 'aspect-video',
    square: 'aspect-square',
    portrait: 'aspect-[3/4]',
  }[aspectRatio];

  return (
    <figure className={`rounded-lg overflow-hidden border border-slate-200 ${className}`}>
      <div className={`relative bg-slate-100 ${aspectClass}`}>
        <img
          src={image.imageUrl}
          alt={image.caption}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = 'none';
            const parent = target.parentElement;
            if (parent) {
              const fallback = document.createElement('div');
              fallback.className = 'absolute inset-0 flex items-center justify-center bg-slate-100';
              fallback.innerHTML = `<p class="text-xs text-slate-400 text-center px-4">${image.caption}</p>`;
              parent.appendChild(fallback);
            }
          }}
        />
        {image.sensitiveLevel === 'SENSITIVE' && (
          <div className="absolute top-2 left-2">
            <span className="text-[10px] font-mono bg-amber-100 border border-amber-300 text-amber-800 rounded px-1.5 py-0.5">
              Contextual Use Only
            </span>
          </div>
        )}
      </div>
      <figcaption className="bg-slate-50 border-t border-slate-100 px-3 py-2">
        <p className="text-xs text-slate-600 leading-snug mb-1">{image.caption}</p>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] text-slate-400 font-mono">
            Credit: {image.credit}
          </span>
          {image.sourceUrl && (
            <a
              href={image.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] text-green-700 hover:text-green-900 font-mono underline"
            >
              Source
            </a>
          )}
          <span className="text-[10px] text-slate-400 font-mono">
            License: {image.license}
          </span>
        </div>
      </figcaption>
    </figure>
  );
}
