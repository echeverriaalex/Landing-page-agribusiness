import { useState } from 'react';
import { Button } from '@/app/components/ui/button';
import { Menu, X, Leaf } from 'lucide-react';

export function Header({ onLoginClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-green-600" />
            <span className="text-xl font-bold text-gray-900">
              AgroClima<span className="text-green-600">Tech</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('features')} 
              className="text-gray-700 hover:text-green-600 transition-colors"
            >
              Características
            </button>
            <button 
              onClick={() => scrollToSection('pricing')} 
              className="text-gray-700 hover:text-green-600 transition-colors"
            >
              Precios
            </button>
            <Button 
              variant="outline" 
              onClick={onLoginClick}
              className="border-green-600 text-green-600 hover:bg-green-50"
            >
              Iniciar Sesión
            </Button>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection('features')}
                className="text-gray-700 hover:text-green-600 text-left px-2 py-2"
              >
                Características
              </button>
              <button
                onClick={() => scrollToSection('pricing')}
                className="text-gray-700 hover:text-green-600 text-left px-2 py-2"
              >
                Precios
              </button>
              <Button 
                onClick={onLoginClick}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                Iniciar Sesión
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
