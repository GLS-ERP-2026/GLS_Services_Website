import type { EquipmentCategory, EquipmentPhoto } from '../../data/equipment';
import { useSlideshow } from '../../hooks/useSlideshow';
import { asset } from '../../lib/paths';
import { BoltIcon, CertificateIcon, GearIcon } from './icons';

/** Each photo shows for five seconds. */
const SLIDE_INTERVAL_MS = 5000;

/** Shown on cards whose photo folder is still empty. */
const emptyIcons = { mechanical: GearIcon, electrical: BoltIcon, offshore: CertificateIcon };

/**
 * `sizes` for a collapsed card vs an open one. A collapsed card loads the
 * smaller file; opening it swaps in the full-size one, and the browser keeps
 * showing the smaller file until the larger has loaded, so nothing blanks.
 */
const SIZES_IDLE = '(min-width: 1081px) 380px, (min-width: 641px) 50vw, 100vw';
const SIZES_OPEN = '(min-width: 1081px) 640px, (min-width: 641px) 50vw, 100vw';

interface Props {
  photos: EquipmentPhoto[];
  category: EquipmentCategory;
  name: string;
  isOpen: boolean;
  /** Puts neighbouring cards' slideshows out of step. */
  startDelayMs: number;
}

export function EquipmentSlideshow({ photos, category, name, isOpen, startDelayMs }: Props) {
  const { activeIndex, prevIndex } = useSlideshow(photos.length, SLIDE_INTERVAL_MS, startDelayMs);

  if (photos.length === 0) {
    const EmptyIcon = emptyIcons[category];
    return (
      <div className="equip-slides equip-slides--empty" aria-hidden="true">
        <EmptyIcon />
      </div>
    );
  }

  const nextIndex = (activeIndex + 1) % photos.length;

  return (
    <div className="equip-slides">
      {photos.map((photo, i) => {
        // Only the photo on show, the one fading out and the one coming next are
        // loaded, so a folder with many photos doesn't slow the page down.
        if (i !== activeIndex && i !== prevIndex && i !== nextIndex) return null;
        const state = i === activeIndex ? 'active' : i === prevIndex ? 'leaving' : 'idle';
        const largest = photo.sources[photo.sources.length - 1];
        return (
          <img
            key={largest.src}
            className={`equip-slide equip-slide--${state}`}
            src={asset(largest.src)}
            srcSet={photo.sources.map((s) => `${asset(s.src)} ${s.width}w`).join(', ')}
            sizes={isOpen ? SIZES_OPEN : SIZES_IDLE}
            width={photo.width}
            height={photo.height}
            alt={i === activeIndex ? name : ''}
            loading="lazy"
            decoding="async"
          />
        );
      })}
    </div>
  );
}
