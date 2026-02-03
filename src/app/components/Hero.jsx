import { Cloud, Droplets, Wind, Sun } from 'lucide-react';
import { Button } from '@/app/components/ui/button';

export function Hero({ onGetStarted }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1707515416694-502935a4cff7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBmaWVsZCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzY5OTU2MTAyfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Tecnología agrícola"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/90 to-green-700/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="flex justify-center gap-4 mb-6">
          <Cloud className="w-10 h-10 text-green-200" />
          <Droplets className="w-10 h-10 text-blue-200" />
          <Wind className="w-10 h-10 text-cyan-200" />
          <Sun className="w-10 h-10 text-yellow-200" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          AgroClima<span className="text-green-300">Tech</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-green-50 mb-8 max-w-3xl mx-auto">
          Monitoreo climático en tiempo real para tus cultivos. Datos precisos de temperatura, humedad, viento y precipitación registrados por nuestras máquinas inteligentes.
        </p>
        
        <p className="text-lg text-green-100 mb-10 max-w-2xl mx-auto">
          Accede a información histórica por hora, día, semana, mes y año. Toma decisiones informadas y maximiza tus rendimientos.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-green-500 hover:bg-green-600 text-white text-lg px-8 py-6"
            onClick={onGetStarted}
          >
            Comenzar Ahora
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-white/10 hover:bg-white/20 text-white border-white text-lg px-8 py-6"
            onClick={() => {
              document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Conocer Más
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  );
}
