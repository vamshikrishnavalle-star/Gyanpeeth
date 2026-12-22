import { useState, useEffect } from 'react';
import { Image as ImageIcon, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';

interface TopicImageFrameProps {
  url: string;
  caption?: string;
  color?: string;
  heightClass?: string;
  showCaption?: boolean;
  interactive?: boolean;
}

export default function TopicImageFrame({
  url,
  caption = '',
  color = '#C45D30',
  heightClass = 'h-80 sm:h-[26rem] lg:h-[32rem]',
  showCaption = true,
  interactive = true,
}: TopicImageFrameProps) {
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setZoomed(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (failed || !url) {
    return (
      <div
        className={`w-full ${heightClass} rounded-xl flex flex-col items-center justify-center text-white p-6 text-center`}
        style={{ background: `linear-gradient(135deg, ${color}, #1A1A1F)` }}
      >
        <ImageIcon size={32} className="opacity-80 mb-2" />
        {caption && <p className="text-sm font-medium opacity-90 max-w-md">{caption}</p>}
      </div>
    );
  }

  return (
    <>
      <figure className="rounded-2xl overflow-hidden border border-gray-200 bg-gray-100 shadow-xs group">
        <div
          onClick={interactive ? () => setOpen(true) : undefined}
          className={`relative w-full ${heightClass} flex items-center justify-center overflow-hidden bg-gray-900/5 ${
            interactive ? 'cursor-zoom-in' : ''
          }`}
        >
          {/* Ambient blurred backdrop so portrait & wide photos fill cleanly with zero cropping */}
          <img
            src={url}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-30 pointer-events-none select-none"
            referrerPolicy="no-referrer"
          />
          {/* Full uncropped primary image scaled to fill cleanly */}
          <img
            src={url}
            alt={caption}
            className="relative z-10 w-full h-full object-contain p-1.5 drop-shadow-sm transition-transform duration-300 group-hover:scale-[1.02]"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
          />

          {interactive && (
            <span className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-sm text-white text-xs font-semibold opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
              <Maximize2 size={13} /> View Full Image
            </span>
          )}
        </div>
        {showCaption && caption && (
          <figcaption className="px-4 py-3 text-sm text-gray-700 bg-white border-t border-gray-100 leading-relaxed">
            {caption}
          </figcaption>
        )}
      </figure>

      {/* Interactive Full-Screen Lightbox */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => {
            setOpen(false);
            setZoomed(false);
          }}
        >
          <div
            className="absolute top-4 right-4 flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setZoomed((z) => !z)}
              className="p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors"
              title={zoomed ? 'Zoom out' : 'Zoom in'}
            >
              {zoomed ? <ZoomOut size={20} /> : <ZoomIn size={20} />}
            </button>
            <button
              onClick={() => {
                setOpen(false);
                setZoomed(false);
              }}
              className="p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors"
              title="Close (Esc)"
            >
              <X size={20} />
            </button>
          </div>

          <div
            className="max-w-5xl max-h-[82vh] overflow-auto flex items-center justify-center rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={url}
              alt={caption}
              onClick={() => setZoomed((z) => !z)}
              className={`rounded-xl shadow-2xl transition-transform duration-300 ${
                zoomed ? 'scale-150 cursor-zoom-out' : 'max-h-[80vh] max-w-full w-auto object-contain cursor-zoom-in'
              }`}
              referrerPolicy="no-referrer"
            />
          </div>

          {caption && (
            <p className="mt-4 max-w-2xl text-center text-sm text-white/90 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl">
              {caption}
            </p>
          )}
        </div>
      )}
    </>
  );
}
