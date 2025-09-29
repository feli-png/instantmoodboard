interface ImageItem {
  url: string;
  description: string;
}

interface ImageGalleryProps {
  images: ImageItem[];
}

export default function ImageGallery({ images }: ImageGalleryProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" data-testid="image-gallery">
      {images.map((image, index) => (
        <div 
          key={index}
          className="image-card bg-muted rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          data-testid={`image-card-${index}`}
        >
          <img
            src={image.url}
            alt={image.description}
            className="w-full h-48 object-cover"
            loading="lazy"
            onError={(e) => {
              // Fallback for broken images
              const target = e.target as HTMLImageElement;
              target.src = `https://via.placeholder.com/800x600/e2e8f0/64748b?text=${encodeURIComponent(image.description)}`;
            }}
          />
          <div className="p-3">
            <p className="text-sm text-muted-foreground truncate">
              {image.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
