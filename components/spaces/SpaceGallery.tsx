import Image from 'next/image';
import type { SpacePhoto } from '@/data/spaces';

export function SpaceGallery({ photos, columns }: { photos: SpacePhoto[]; columns: 3 | 4 }) {
  return <div className={`spaces-gallery spaces-gallery-${columns}`}>
    {photos.map((photo, index) => <figure className="spaces-photo" key={`${photo.src}-${index}`}>
      <Image src={photo.src} alt={photo.alt} width={1448} height={1086} sizes="(max-width: 420px) 100vw, (max-width: 900px) 50vw, 33vw" />
      <figcaption>
        <span className="spaces-photo-name">{photo.label}</span>
        {photo.capacity && <span className="spaces-photo-details"><span>{photo.capacity}</span><span className="spaces-photo-price">{photo.price}</span></span>}
      </figcaption>
    </figure>)}
  </div>;
}
