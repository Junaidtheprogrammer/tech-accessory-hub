import { ImageWithFallback } from './figma/ImageWithFallback';
import { Smartphone, Laptop, Headphones, ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  title: string;
  description: string;
  image: string;
  itemCount: number;
  icon: React.ReactNode;
  gradient: string;
  onClick: () => void;
}

function CategoryCard({ title, description, image, itemCount, icon, gradient, onClick }: CategoryCardProps) {
  return (
    <div 
      onClick={onClick}
      className="relative rounded-3xl overflow-hidden group cursor-pointer h-96 animate-in fade-in zoom-in duration-500"
    >
      <ImageWithFallback 
        src={image}
        alt={title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <div className={`absolute inset-0 bg-gradient-to-t ${gradient} group-hover:opacity-90 transition-opacity duration-300`}></div>
      
      {/* Icon Badge */}
      <div className="absolute top-6 right-6 w-14 h-14 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center border border-white/30 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
        {icon}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-8 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
        <div className="space-y-3">
          <h3 className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{title}</h3>
          <p className="text-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{description}</p>
          <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
            <div className="text-white/90">{itemCount}+ Products</div>
            <button className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl hover:bg-white/30 transition-all duration-300 border border-white/30">
              <span>Explore</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Shine Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
      </div>
    </div>
  );
}

export function CategorySection({ onNavigate }: { onNavigate?: (page: 'home' | 'mobile' | 'computer') => void }) {
  const categories = [
    {
      title: "Mobile Accessories",
      description: "Cases, chargers, and more for your smartphone",
      image: "https://images.unsplash.com/photo-1535157412991-2ef801c1748b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9uZSUyMGNhc2V8ZW58MXx8fHwxNzY0Mzg0NjI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      itemCount: 150,
      icon: <Smartphone className="w-7 h-7 text-white" />,
      gradient: "from-blue-600/70 via-blue-600/50 to-transparent",
      onClick: () => onNavigate?.('mobile')
    },
    {
      title: "Computer Peripherals",
      description: "Keyboards, mice, and laptop accessories",
      image: "https://images.unsplash.com/photo-1674471361344-209ca7fbfbf1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMGtleWJvYXJkJTIwbW91c2V8ZW58MXx8fHwxNzY0NDU4Mjc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      itemCount: 200,
      icon: <Laptop className="w-7 h-7 text-white" />,
      gradient: "from-purple-600/70 via-purple-600/50 to-transparent",
      onClick: () => onNavigate?.('computer')
    },
    {
      title: "Audio Devices",
      description: "Headphones, earbuds, and speakers",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXN8ZW58MXx8fHwxNzY0NDA1NDMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      itemCount: 120,
      icon: <Headphones className="w-7 h-7 text-white" />,
      gradient: "from-pink-600/70 via-pink-600/50 to-transparent",
      onClick: () => {}
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-100 to-pink-100 rounded-full blur-3xl opacity-30"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom duration-700">
          <div className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            <span className="text-sm tracking-wider uppercase">Categories</span>
          </div>
          <h2 className="text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Explore our wide range of accessories designed to enhance your digital lifestyle
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CategoryCard {...category} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}