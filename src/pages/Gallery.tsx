import { useState } from 'react';
import PageLayout from '@/components/layout/PageLayout';
import PageBanner from '@/components/common/PageBanner';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { X } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Generate array of Oracle images
  const oracleImages = Array.from({ length: 68 }, (_, i) => ({
    id: i + 1,
    src: `/Oracle/Oracle-${i + 1}.jpg`,
    alt: `Oracle Healthcare facility and services ${i + 1}`,
    category: i < 20 ? 'Facilities' : i < 40 ? 'Equipment' : i < 60 ? 'Services' : 'Team'
  }));

  const categories = ['All', 'Facilities', 'Equipment', 'Services', 'Team'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All' 
    ? oracleImages 
    : oracleImages.filter(img => img.category === activeCategory);

  return (
    <PageLayout>
      <PageBanner
        title="Gallery"
        subtitle="Take a visual tour of our modern medical facility and state-of-the-art equipment"
        backgroundImage="/Oracle/Oracle-35.jpg"
      />

      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Our <span className="gradient-text">Healthcare Facility</span></h2>
            <p className="section-description">
              Explore our modern medical center with advanced equipment and comfortable patient areas designed for excellent healthcare delivery.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                  activeCategory === category
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className="aspect-square overflow-hidden rounded-lg cursor-pointer group hover-scale shadow-sm hover:shadow-md transition-all duration-300"
                onClick={() => setSelectedImage(image.src)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No images found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Image Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 bg-transparent border-none shadow-none">
          <div className="relative">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-10 right-0 z-50 p-2 text-white hover:text-gray-300 transition-colors"
            >
              <X size={24} />
            </button>
            {selectedImage && (
              <img
                src={selectedImage}
                alt="Gallery image"
                className="w-full max-h-[80vh] object-contain rounded-lg"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
};

export default Gallery;