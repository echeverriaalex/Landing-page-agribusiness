import { Check } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardHeader } from '@/app/components/ui/card';

const plans = [
  {
    name: 'Básico',
    price: '49',
    description: 'Ideal para pequeños agricultores',
    features: [
      'Hasta 2 ubicaciones',
      'Datos históricos de 30 días',
      'Actualización cada 3 horas',
      'Reportes semanales',
      'Acceso web',
      'Soporte por email'
    ],
    highlighted: false,
    color: 'border-gray-200'
  },
  {
    name: 'Profesional',
    price: '99',
    description: 'Para operaciones medianas',
    features: [
      'Hasta 10 ubicaciones',
      'Datos históricos de 1 año',
      'Actualización cada hora',
      'Reportes diarios personalizados',
      'Acceso web y móvil',
      'Alertas en tiempo real',
      'API de integración',
      'Soporte prioritario'
    ],
    highlighted: true,
    color: 'border-green-500 ring-2 ring-green-500'
  },
  {
    name: 'Enterprise',
    price: '249',
    description: 'Para grandes operaciones',
    features: [
      'Ubicaciones ilimitadas',
      'Datos históricos ilimitados',
      'Actualización en tiempo real',
      'Reportes personalizados ilimitados',
      'Acceso web, móvil y desktop',
      'Alertas avanzadas personalizadas',
      'API completa',
      'Análisis predictivo con IA',
      'Gestor de cuenta dedicado',
      'Soporte 24/7'
    ],
    highlighted: false,
    color: 'border-gray-200'
  }
];

export function Pricing({ onSelectPlan }) {
  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Planes y Precios
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Elige el plan que mejor se adapte a las necesidades de tu operación agrícola
          </p>
          <div className="mt-4 inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm">
            Todos los planes incluyen 14 días de prueba gratuita
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`${plan.color} ${plan.highlighted ? 'transform md:scale-105 shadow-2xl' : 'shadow-lg'} relative overflow-hidden transition-transform hover:scale-105`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 right-0 bg-green-500 text-white px-4 py-1 text-sm rounded-bl-lg">
                  Más Popular
                </div>
              )}
              
              <CardHeader className="text-center pb-8 pt-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-5xl font-bold text-gray-900">${plan.price}</span>
                  <span className="text-gray-600">/mes</span>
                </div>
              </CardHeader>

              <CardContent className="pb-8">
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full ${plan.highlighted ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-900 hover:bg-gray-800'} text-white`}
                  size="lg"
                  onClick={() => onSelectPlan(plan.name)}
                >
                  Comenzar Ahora
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center text-gray-600">
          <p>¿Necesitas un plan personalizado? <button className="text-green-600 hover:text-green-700 font-semibold">Contáctanos</button></p>
        </div>
      </div>
    </section>
  );
}
