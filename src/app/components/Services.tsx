import { Wrench, Car, Gauge, Droplet, Wind, Battery, Settings, Shield, Bike, Zap, Cog, CircuitBoard } from 'lucide-react';

const carServices = [
  {
    icon: Wrench,
    title: 'General Car Repairs',
    description: 'Comprehensive diagnostic and repair services for all car makes and models.',
  },
  {
    icon: Car,
    title: 'Brake Service',
    description: 'Complete brake inspection, pad replacement, and rotor resurfacing.',
  },
  {
    icon: Droplet,
    title: 'Oil Changes',
    description: 'Fast and affordable oil changes with full fluid level inspection.',
  },
  {
    icon: Gauge,
    title: 'Engine Diagnostics',
    description: 'Advanced computer diagnostics to identify and fix engine issues.',
  },
  {
    icon: Wind,
    title: 'AC Service',
    description: 'Air conditioning repair, recharge, and maintenance services.',
  },
  {
    icon: Battery,
    title: 'Battery & Electrical',
    description: 'Battery testing, replacement, and electrical system repairs.',
  },
];

const bikeServices = [
  {
    icon: Bike,
    title: 'Bike General Service',
    description: 'Complete bike servicing including chain cleaning, oil change, and tune-up.',
  },
  {
    icon: Cog,
    title: 'Engine Repair',
    description: 'Expert motorcycle engine diagnosis and repair services.',
  },
  {
    icon: Zap,
    title: 'Electrical Works',
    description: 'Battery, wiring, headlight, and indicator repair services.',
  },
  {
    icon: CircuitBoard,
    title: 'Parts Replacement',
    description: 'Genuine and aftermarket parts replacement for all bike models.',
  },
  {
    icon: Settings,
    title: 'Brake & Clutch',
    description: 'Brake pad replacement, clutch adjustment, and repairs.',
  },
  {
    icon: Shield,
    title: 'Regular Maintenance',
    description: 'Scheduled maintenance to keep your bike running smoothly.',
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From routine maintenance to major repairs, we offer comprehensive auto care services for both cars and bikes at your doorstep.
          </p>
        </div>
        
        {/* Car Services */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Car className="w-6 h-6 text-blue-600" />
            Car Services
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {carServices.map((service, index) => (
              <div 
                key={index}
                className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow hover:border-blue-300"
              >
                <service.icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Bike Services */}
        <div>
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Bike className="w-6 h-6 text-red-600" />
            Bike Services
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {bikeServices.map((service, index) => (
              <div 
                key={index}
                className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow hover:border-red-300"
              >
                <service.icon className="w-12 h-12 text-red-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}