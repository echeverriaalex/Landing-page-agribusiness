import { Leaf, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-8 h-8 text-green-500" />
              <span className="text-xl font-bold text-white">
                AgroClima<span className="text-green-500">Tech</span>
              </span>
            </div>
            <p className="text-sm text-gray-400">
              Tecnología de monitoreo climático para maximizar la productividad de tus cultivos.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Producto</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-sm hover:text-green-500 transition-colors">Características</a></li>
              <li><a href="#pricing" className="text-sm hover:text-green-500 transition-colors">Precios</a></li>
              <li><a href="#" className="text-sm hover:text-green-500 transition-colors">Integraciones</a></li>
              <li><a href="#" className="text-sm hover:text-green-500 transition-colors">API</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm hover:text-green-500 transition-colors">Sobre Nosotros</a></li>
              <li><a href="#" className="text-sm hover:text-green-500 transition-colors">Blog</a></li>
              <li><a href="#" className="text-sm hover:text-green-500 transition-colors">Casos de Éxito</a></li>
              <li><a href="#" className="text-sm hover:text-green-500 transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-green-500" />
                <span>info@agroclimatech.com</span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-green-500" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-green-500" />
                <span>Valle Central, Costa Rica</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © 2026 AgroClimaTech. Todos los derechos reservados.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-green-500 transition-colors">Política de Privacidad</a>
              <a href="#" className="hover:text-green-500 transition-colors">Términos de Servicio</a>
              <a href="#" className="hover:text-green-500 transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
