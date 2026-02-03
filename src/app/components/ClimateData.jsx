import { Thermometer, Droplets, Wind, CloudRain } from 'lucide-react';

const climateFactors = [
  {
    icon: Thermometer,
    title: 'Temperatura',
    description: 'Monitoreo continuo de temperatura ambiente y del suelo',
    color: 'bg-red-50 text-red-600',
    metrics: ['Temperatura máxima', 'Temperatura mínima', 'Temperatura promedio']
  },
  {
    icon: Droplets,
    title: 'Humedad',
    description: 'Medición precisa de humedad relativa y del suelo',
    color: 'bg-blue-50 text-blue-600',
    metrics: ['Humedad relativa', 'Humedad del suelo', 'Punto de rocío']
  },
  {
    icon: Wind,
    title: 'Viento',
    description: 'Velocidad y dirección del viento en tiempo real',
    color: 'bg-cyan-50 text-cyan-600',
    metrics: ['Velocidad del viento', 'Dirección', 'Ráfagas máximas']
  },
  {
    icon: CloudRain,
    title: 'Precipitación',
    description: 'Registro detallado de lluvia y pronósticos',
    color: 'bg-indigo-50 text-indigo-600',
    metrics: ['Precipitación acumulada', 'Intensidad', 'Probabilidad']
  }
];

export function ClimateData() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Factores Climáticos Monitoreados
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nuestras máquinas registran los datos más importantes para tus cultivos
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {climateFactors.map((factor, index) => {
            const Icon = factor.icon;
            return (
              <div key={index} className="flex gap-6 p-6 rounded-xl border border-gray-200 hover:border-green-300 transition-colors">
                <div className={`${factor.color} rounded-lg p-4 h-fit`}>
                  <Icon className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                    {factor.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {factor.description}
                  </p>
                  <ul className="space-y-2">
                    {factor.metrics.map((metric, idx) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {metric}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Data visualization example */}
        <div className="mt-16 p-8 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">
              Visualiza tus Datos
            </h3>
            <p className="text-gray-600">
              Accede a gráficos interactivos organizados por:
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {['Hora', 'Día', 'Semana', 'Mes', 'Año'].map((period) => (
              <div key={period} className="bg-white rounded-lg p-4 text-center shadow-md">
                <div className="text-3xl font-bold text-green-600 mb-1">
                  {period === 'Hora' && '24h'}
                  {period === 'Día' && '7d'}
                  {period === 'Semana' && '4s'}
                  {period === 'Mes' && '12m'}
                  {period === 'Año' && '5a'}
                </div>
                <div className="text-sm text-gray-600">{period}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
