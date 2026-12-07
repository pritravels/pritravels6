import { useState } from 'react';
import { Expand, MapPin } from 'lucide-react';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/priTravelsData';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { ResilientImage } from '../components/ResilientImage';

const GALLERY_CATEGORIES: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Coastline & Beaches',
  'Hill Country',
  'Heritage & Temples',
  'Wildlife & Safari',
  'Culinary & Moments',
];

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryPhoto['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    selectedCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);

  return (
    <>
      <section className="bg-deep-ocean-blue text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4">
          <span className="font-label text-[12px] font-semibold text-sunset-gold uppercase tracking-wider">
            Through Our Lens
          </span>
          <h1 className="font-display text-[34px] lg:text-[48px] leading-[42px] lg:leading-[56px] font-bold text-balance">
            Sri Lanka Photo Gallery
          </h1>
          <p className="font-body text-[16px] lg:text-[18px] leading-[28px] text-sand-50 max-w-2xl">
            Sunlit southern shores, emerald mountain viaducts, ancient citadels, and wild encounters captured along our island routes.
          </p>
        </div>
      </section>

      <section className="bg-warm-sand py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <div className="flex flex-wrap items-center gap-2">
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-full font-label text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCategory === category
                    ? 'bg-deep-ocean-blue text-white'
                    : 'bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-primary-container'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group bg-light-surface rounded-2xl overflow-hidden border border-light-outline-variant shadow-sm hover:shadow-lg transition-all duration-200 text-left flex flex-col cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <ResilientImage
                    src={photo.image}
                    alt={photo.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-deep-ocean-blue/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="p-5 flex flex-col gap-1">
                  <h2 className="font-headline text-[18px] font-semibold text-light-primary">
                    {photo.title}
                  </h2>
                  <p className="inline-flex items-center gap-1.5 font-body text-[13px] text-light-on-surface-variant">
                    <MapPin className="w-3.5 h-3.5 text-light-secondary shrink-0" aria-hidden="true" />
                    <span>{photo.location}</span>
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <GalleryLightbox
        photos={visiblePhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
