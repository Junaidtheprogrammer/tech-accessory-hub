import { Truck, Shield, CreditCard, Headphones } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: Truck,
      title: "Free Shipping",
      description: "On orders over $50",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Shield,
      title: "Secure Payment",
      description: "100% secure transactions",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: CreditCard,
      title: "Money Back",
      description: "30-day guarantee",
      gradient: "from-pink-500 to-rose-500"
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Dedicated customer service",
      gradient: "from-orange-500 to-yellow-500"
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index} 
                className="group flex flex-col items-center text-center text-white animate-in fade-in zoom-in duration-500"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`relative bg-white/20 backdrop-blur-sm p-6 rounded-2xl mb-4 group-hover:scale-110 transition-all duration-300 border border-white/30 group-hover:bg-white/30`}>
                  <Icon className="w-10 h-10" />
                  {/* Glow effect */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`}></div>
                </div>
                <h3 className="mb-2 group-hover:scale-105 transition-transform duration-300">{feature.title}</h3>
                <p className="text-blue-100 group-hover:text-white transition-colors duration-300">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
