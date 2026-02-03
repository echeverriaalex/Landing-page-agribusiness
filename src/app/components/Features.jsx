import { Cloud, TrendingUp, Calendar, Database, Bell, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/app/components/ui/card';

const features = [
  {
    icon: Cloud,
    title: 'Monitoreo en Tiempo Real',
    description: 'Datos climáticos actualizados cada hora directamente desde tus campos.',
    color: 'text-blue-500'
  },
  {
    icon: TrendingUp,
    title: 'Análisis Predictivo',
    description: 'Tendencias y predicciones basadas en datos históricos para planificar mejor.',
    color: 'text-green-500'
  },
  {
    icon: Calendar,
    title: 'Historial Completo',
    description: 'Accede a registros por hora, día, semana, mes y año de todos los parámetros.',
    color: 'text-purple-500'
  },
  {
    icon: Database,
    title: 'Almacenamiento Seguro',
    description: 'Todos tus datos climáticos almacenados de forma segura en la nube.',
    color: 'text-orange-500'
  },
  {
    icon: Bell,
    title: 'Alertas Personalizadas',
    description: 'Recibe notificaciones cuando las condiciones climáticas requieran tu atención.',
    color: 'text-red-500'
  },
  {
    icon: MapPin,
    title: 'Múltiples Ubicaciones',
    description: 'Monitorea diferentes parcelas y ubicaciones desde un solo dashboard.',
    color: 'text-cyan-500'
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tecnología al Servicio de tu Campo
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nuestras máquinas registran datos climáticos críticos que te ayudan a optimizar tus cultivos
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className={`${feature.color} mb-4`}>
                    <Icon className="w-12 h-12" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
