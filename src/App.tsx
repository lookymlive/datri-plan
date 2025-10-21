import { Download } from "lucide-react";

const DatriRugbyPlan = () => {
  const generatePDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-6 md:p-8 mb-8 print:shadow-none">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">
              PLAN ESTRATÉGICO DATRI
            </h1>
            <p className="text-lg md:text-xl text-blue-700 mb-4">
              Indumentaria Rugby Premium - Rosario, Argentina
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600 mb-6">
              <span>🏉 Especialización Rugby</span>
              <span>🇦🇷 100% Argentino</span>
              <span>✨ Bordados Premium</span>
            </div>
          </div>

          <button
            onClick={generatePDF}
            className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors print:hidden"
          >
            <Download size={20} />
            Imprimir o Guardar como PDF
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 space-y-8 print:shadow-none">
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-blue-900 border-b-4 border-blue-900 pb-3 mb-6">
              INTRODUCCIÓN Y CONCEPTO
            </h2>

            <div className="bg-blue-50 border-l-4 border-blue-900 p-6 mb-6">
              <h3 className="text-xl font-bold text-blue-800 mb-3">
                DATRI - Marca Premium Rugby Rosario
              </h3>
              <p className="mb-3">
                <strong className="text-blue-900">Concepto:</strong>{" "}
                Indumentaria deportiva de alta calidad especializada en rugby,
                con foco en identidad de clubes rosarinos mediante bordados
                artesanales y diseños exclusivos.
              </p>
              <p>
                <strong className="text-blue-900">Propuesta de Valor:</strong>{" "}
                El orgullo de tu club, bordado con pasión argentina
              </p>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-4">
              Target Principal
            </h3>
            <ul className="list-disc pl-6 space-y-2 mb-6">
              <li>
                <strong>Primario:</strong> Jugadores y socios de clubes de rugby
                rosarinos (18-45 años)
              </li>
              <li>
                <strong>Secundario:</strong> Familias rugby, exjugadores,
                supporters (25-60 años)
              </li>
              <li>
                <strong>Perfil:</strong> NSE ABC1, valoran calidad, tradición y
                pertenencia
              </li>
              <li>
                <strong>Comportamiento:</strong> Compran 2-4 prendas deportivas
                premium por año
              </li>
            </ul>

            <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-4">
              Clubes Objetivo - Fase 1 (Rosario)
            </h3>
            <ol className="list-decimal pl-6 space-y-2">
              <li>
                <strong>Caranchos RC</strong> - Club emblemático, gran comunidad
              </li>
              <li>
                <strong>Jockey Club Rosario</strong> - Tradición y prestigio
              </li>
              <li>
                <strong>Old Resian</strong> - Historia y competitividad
              </li>
              <li>
                <strong>Universitario de Rosario</strong> - Base juvenil amplia
              </li>
              <li>
                <strong>Provincial de Rosario</strong> - Identidad fuerte
              </li>
              <li>
                <strong>Duendes RC</strong> - Crecimiento sostenido
              </li>
            </ol>
          </section>

          <section className="pt-8 border-t-2 border-gray-200">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-900 border-b-4 border-blue-900 pb-3 mb-6">
              FASE 1: IDENTIDAD DE MARCA (Semanas 1-4)
            </h2>

            <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-4">
              1.1 Desarrollo de Marca DATRI
            </h3>

            <h4 className="text-lg md:text-xl font-bold text-blue-700 mb-3">
              Naming y Significado
            </h4>
            <ul className="list-disc pl-6 space-y-2 mb-6">
              <li>
                <strong>DATRI:</strong> Nombre corto, memorable, con sonoridad
                deportiva
              </li>
              <li>Fácil pronunciación en español e inglés</li>
              <li>Disponible para registro de marca</li>
            </ul>

            <h4 className="text-lg md:text-xl font-bold text-blue-700 mb-3">
              Posicionamiento Estratégico
            </h4>
            <div className="bg-slate-100 p-6 rounded-lg mb-6">
              <p className="mb-2">
                <strong>Categoría:</strong> Premium Rugby Wear
              </p>
              <p className="mb-2">
                <strong>Diferenciador:</strong> Bordados 3D artesanales más
                identidad clubes
              </p>
              <p className="mb-2">
                <strong>Precio:</strong> Premium (20-30% sobre competencia
                masiva)
              </p>
              <p>
                <strong>Distribución:</strong> Selectiva (clubes más online más
                multimarca select)
              </p>
            </div>

            <h4 className="text-lg md:text-xl font-bold text-blue-700 mb-3">
              Valores de Marca
            </h4>
            <ul className="list-disc pl-6 space-y-2 mb-6">
              <li>
                <strong>Tradición:</strong> Respeto por la historia del rugby
                argentino
              </li>
              <li>
                <strong>Calidad:</strong> Materiales y confección superior
              </li>
              <li>
                <strong>Pertenencia:</strong> Conexión emocional con el club
              </li>
              <li>
                <strong>Argentinidad:</strong> Producción y diseño 100% nacional
              </li>
              <li>
                <strong>Artesanía:</strong> Bordados hechos con dedicación
              </li>
            </ul>

            <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-4">
              1.2 Identidad Visual
            </h3>

            <div className="bg-slate-100 p-6 rounded-lg mb-6">
              <p className="mb-2">
                <strong>Estilo:</strong> Moderno-deportivo con guiño tradicional
              </p>
              <p className="mb-2">
                <strong>Elementos:</strong> Tipografía bold más símbolo pelota
                rugby estilizada
              </p>
              <p className="mb-2">
                <strong>Colores institucionales:</strong>
              </p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li>Azul Marino principal</li>
                <li>Blanco secundario</li>
                <li>Dorado detalles premium</li>
                <li>Negro textos y contramarcos</li>
              </ul>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-4">
              1.3 Tareas Semana por Semana
            </h3>
            <div className="bg-amber-50 border-l-4 border-amber-500 p-6">
              <p className="mb-2">
                <strong>Semana 1:</strong> Briefing a diseñador gráfico más 3
                propuestas logo
              </p>
              <p className="mb-2">
                <strong>Semana 2:</strong> Selección y refinamiento de logo más
                paleta de colores
              </p>
              <p className="mb-2">
                <strong>Semana 3:</strong> Manual de marca básico más
                aplicaciones
              </p>
              <p>
                <strong>Semana 4:</strong> Registro de marca (inicio trámite
                INPI) más redes sociales
              </p>
            </div>
          </section>

          <section className="pt-8 border-t-2 border-gray-200">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-900 border-b-4 border-blue-900 pb-3 mb-6">
              FASE 2: DISEÑO DE PRODUCTO (Semanas 5-12)
            </h2>

            <div className="bg-blue-50 border-l-4 border-blue-900 p-6 mb-6">
              <h4 className="text-lg md:text-xl font-bold text-blue-800 mb-3">
                CHOMBA CARANCHO - Diseño Signature
              </h4>
              <p>
                Inspirada en la tradición del rugby argentino con toques de
                modernidad premium
              </p>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-4">
              2.1 Especificaciones Técnicas de Tela
            </h3>
            <div className="overflow-x-auto mb-6">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-blue-900 text-white">
                    <th className="border border-gray-300 p-3 text-left">
                      Característica
                    </th>
                    <th className="border border-gray-300 p-3 text-left">
                      Especificación
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white">
                    <td className="border border-gray-300 p-3">
                      <strong>Material</strong>
                    </td>
                    <td className="border border-gray-300 p-3">
                      Piqué de algodón peinado 92% más Elastano 8%
                    </td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="border border-gray-300 p-3">
                      <strong>Gramaje</strong>
                    </td>
                    <td className="border border-gray-300 p-3">
                      240 gr/m² (verano) / 280 gr/m² (invierno)
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border border-gray-300 p-3">
                      <strong>Tratamiento</strong>
                    </td>
                    <td className="border border-gray-300 p-3">
                      Preencogido, peinado, mercerizado
                    </td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="border border-gray-300 p-3">
                      <strong>Tacto</strong>
                    </td>
                    <td className="border border-gray-300 p-3">
                      Suave al tacto, resistente, con caída
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border border-gray-300 p-3">
                      <strong>Respirabilidad</strong>
                    </td>
                    <td className="border border-gray-300 p-3">
                      Alta (ideal clima Rosario)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-4">
              2.2 Diseño del Cuello - 3 Opciones
            </h3>

            <div className="bg-slate-100 p-6 rounded-lg mb-4">
              <p className="font-bold text-lg mb-3">
                OPCIÓN 1: Cuello Rugby Clásico
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Alto 7cm, con pie de cuello reforzado</li>
                <li>Cierre con 3 botones ocultos bajo tapeta</li>
                <li>
                  Interior del cuello con colores del club (detalle signature)
                </li>
                <li>Costuras reforzadas en puntas</li>
              </ul>
            </div>

            <div className="bg-slate-100 p-6 rounded-lg mb-4">
              <p className="font-bold text-lg mb-3">
                OPCIÓN 2: Cuello Camisero Premium
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Cuello camisero estructurado con ballenas removibles</li>
                <li>Tapeta vista con 4 botones madre perla</li>
                <li>Franja interna en colores del club</li>
                <li>Más formal, ideal para uso casual-elegante</li>
              </ul>
            </div>

            <div className="bg-slate-100 p-6 rounded-lg mb-6">
              <p className="font-bold text-lg mb-3">
                OPCIÓN 3: Cuello Mao Deportivo (Recomendado)
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Cuello mao 5cm con abertura lateral 8cm</li>
                <li>Cierre con 2 botones a presión ocultos</li>
                <li>Franja de color club en borde superior interno</li>
                <li>Look moderno, versátil, muy vendible</li>
              </ul>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-4">
              2.3 Escudo de Pelota Rugby - Elemento Diferenciador
            </h3>
            <div className="bg-blue-50 border-l-4 border-blue-900 p-6 mb-6">
              <p className="mb-4">
                <strong>Concepto:</strong> Pelota de rugby en 3D con bordado de
                alta densidad que simula textura de cuero y costuras reales
              </p>

              <p className="font-bold mb-2">Dimensiones:</p>
              <ul className="list-disc pl-6 space-y-1 mb-4">
                <li>Alto: 7cm</li>
                <li>Ancho: 4.5cm</li>
                <li>Ubicación: Pecho izquierdo, 8cm bajo costura de hombro</li>
              </ul>

              <p className="font-bold mb-2">Técnica de Bordado:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>
                  Bordado 3D con relleno de espuma de 3mm (efecto relieve)
                </li>
                <li>Contorno en punto satín denso (8-10 puntadas por mm)</li>
                <li>Costuras de pelota en hilo contrastante blanco o beige</li>
                <li>Textura en punto tatami que simula cuero graneado</li>
                <li>Base en tono cuero marrón</li>
              </ul>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-4">
              2.4 Colección Inicial - 3 Modelos
            </h3>

            <div className="bg-slate-100 p-6 rounded-lg mb-4">
              <p className="font-bold text-lg mb-3">MODELO 1: DATRI CLASSIC</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Chomba lisa color sólido (blanco, negro, azul marino)</li>
                <li>Escudo pelota rugby bordado central</li>
                <li>Cuello mao con detalles de club</li>
                <li>Precio objetivo: $68.000</li>
              </ul>
            </div>

            <div className="bg-slate-100 p-6 rounded-lg mb-4">
              <p className="font-bold text-lg mb-3">MODELO 2: DATRI HERITAGE</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>
                  Con franjas horizontales estilo rugby en hombros y mangas
                </li>
                <li>Escudo pelota más escudo club en pecho</li>
                <li>Nombre del club bordado en espalda</li>
                <li>Edición especial por club</li>
                <li>Precio objetivo: $82.000</li>
              </ul>
            </div>

            <div className="bg-slate-100 p-6 rounded-lg mb-6">
              <p className="font-bold text-lg mb-3">MODELO 3: DATRI URBAN</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Diseño minimalista, escudo pelota pequeño y discreto</li>
                <li>Corte slim fit más urbano</li>
                <li>Sin menciones al club (uso diario)</li>
                <li>Colores tendencia (verde militar, bordo, gris medio)</li>
                <li>Precio objetivo: $72.000</li>
              </ul>
            </div>
          </section>

          <section className="pt-8 border-t-2 border-gray-200">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-900 border-b-4 border-blue-900 pb-3 mb-6">
              FASE 3: COSTOS Y PRODUCCIÓN
            </h2>

            <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-4">
              Estructura de Costos por Chomba
            </h3>
            <div className="overflow-x-auto mb-6">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-blue-900 text-white">
                    <th className="border border-gray-300 p-3 text-left">
                      Concepto
                    </th>
                    <th className="border border-gray-300 p-3 text-left">
                      Costo
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white">
                    <td className="border border-gray-300 p-3">
                      Tela (1.3m piqué premium)
                    </td>
                    <td className="border border-gray-300 p-3">
                      $7.150 - $9.100
                    </td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="border border-gray-300 p-3">
                      Confección completa
                    </td>
                    <td className="border border-gray-300 p-3">$13.000</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border border-gray-300 p-3">
                      Bordado (escudo pelota más logo)
                    </td>
                    <td className="border border-gray-300 p-3">$5.700</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="border border-gray-300 p-3">
                      Avíos (botones, hilos, etiquetas)
                    </td>
                    <td className="border border-gray-300 p-3">$2.100</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border border-gray-300 p-3">
                      Packaging premium
                    </td>
                    <td className="border border-gray-300 p-3">$1.550</td>
                  </tr>
                  <tr className="bg-blue-100">
                    <td className="border border-gray-300 p-3">
                      <strong>COSTO TOTAL PRODUCCIÓN</strong>
                    </td>
                    <td className="border border-gray-300 p-3">
                      <strong>$29.500 - $31.450</strong>
                    </td>
                  </tr>
                  <tr className="bg-green-100">
                    <td className="border border-gray-300 p-3">
                      <strong>PRECIO VENTA SUGERIDO</strong>
                    </td>
                    <td className="border border-gray-300 p-3">
                      <strong>$68.000 - $82.000</strong>
                    </td>
                  </tr>
                  <tr className="bg-green-50">
                    <td className="border border-gray-300 p-3">
                      <strong>MARGEN BRUTO</strong>
                    </td>
                    <td className="border border-gray-300 p-3">
                      <strong>130% - 160%</strong>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="pt-8 border-t-2 border-gray-200">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-900 border-b-4 border-blue-900 pb-3 mb-6">
              INVERSIÓN INICIAL Y PROYECCIÓN
            </h2>

            <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-4">
              Inversión Inicial Requerida
            </h3>
            <div className="overflow-x-auto mb-6">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-blue-900 text-white">
                    <th className="border border-gray-300 p-3 text-left">
                      Concepto
                    </th>
                    <th className="border border-gray-300 p-3 text-left">
                      Monto (ARS)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white">
                    <td className="border border-gray-300 p-3">
                      Desarrollo de marca e identidad
                    </td>
                    <td className="border border-gray-300 p-3">$350.000</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="border border-gray-300 p-3">
                      Muestras y prototipos (15 unidades)
                    </td>
                    <td className="border border-gray-300 p-3">$400.000</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border border-gray-300 p-3">
                      Stock inicial telas (200m)
                    </td>
                    <td className="border border-gray-300 p-3">$1.200.000</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="border border-gray-300 p-3">
                      Producción inicial (60 chombas)
                    </td>
                    <td className="border border-gray-300 p-3">$1.800.000</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border border-gray-300 p-3">
                      Fotografía y contenido
                    </td>
                    <td className="border border-gray-300 p-3">$300.000</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="border border-gray-300 p-3">
                      Web y e-commerce
                    </td>
                    <td className="border border-gray-300 p-3">$250.000</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border border-gray-300 p-3">
                      Marketing lanzamiento
                    </td>
                    <td className="border border-gray-300 p-3">$400.000</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="border border-gray-300 p-3">
                      Capital de trabajo
                    </td>
                    <td className="border border-gray-300 p-3">$600.000</td>
                  </tr>
                  <tr className="bg-blue-900 text-white">
                    <td className="border border-gray-300 p-3">
                      <strong>TOTAL INVERSIÓN</strong>
                    </td>
                    <td className="border border-gray-300 p-3">
                      <strong>$5.300.000</strong>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-4">
              Proyección Primer Año
            </h3>
            <div className="bg-green-50 border-l-4 border-green-600 p-6 mb-6">
              <p className="mb-2">
                <strong>Mes 1-3:</strong> 60 unidades vendidas
              </p>
              <p className="mb-2">
                <strong>Mes 4-6:</strong> 120 unidades
              </p>
              <p className="mb-2">
                <strong>Mes 7-12:</strong> 300 unidades
              </p>
              <p className="mt-4 text-lg">
                <strong>Total año 1:</strong> 480 chombas por $70.000 promedio ={" "}
                <strong className="text-green-700 text-xl">$33.600.000</strong>
              </p>
              <p className="mt-2">
                <strong>Punto de equilibrio:</strong> Mes 8-9
              </p>
            </div>
          </section>

          <section className="pt-8 border-t-2 border-gray-200">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-900 border-b-4 border-blue-900 pb-3 mb-6">
              PRÓXIMOS PASOS INMEDIATOS
            </h2>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg md:text-xl font-bold text-blue-800 mb-4">
                Esta Semana:
              </h3>
              <ol className="list-decimal pl-6 space-y-3">
                <li className="font-semibold">
                  Definir logo DATRI (contratar diseñador gráfico freelance)
                </li>
                <li className="font-semibold">
                  Contactar 3 talleres de confección en Rosario para visitar
                </li>
                <li className="font-semibold">
                  Visitar 2 casas de bordado computarizado (pedir muestras)
                </li>
                <li className="font-semibold">
                  Comprar 30 metros de piqué para primer prototipo
                </li>
                <li className="font-semibold">
                  Hacer sketch manual del diseño del chomba (frente, espalda,
                  detalles)
                </li>
                <li className="font-semibold">
                  Lista de 10 contactos en clubes para presentar proyecto
                </li>
                <li className="font-semibold">
                  Registrar dominio y crear Instagram @datri.rugby
                </li>
              </ol>
            </div>
          </section>

          <section className="pt-8 border-t-2 border-gray-200">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-900 border-b-4 border-blue-900 pb-3 mb-6">
              CLAVES DEL ÉXITO
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-100 p-6 rounded-lg">
                <h4 className="font-bold text-lg text-blue-900 mb-3">
                  Calidad Impecable
                </h4>
                <p>
                  No negociar en bordados ni confección. La calidad es el único
                  diferenciador real.
                </p>
              </div>

              <div className="bg-slate-100 p-6 rounded-lg">
                <h4 className="font-bold text-lg text-blue-900 mb-3">
                  Identidad Emocional
                </h4>
                <p>
                  Conectar con el orgullo de club. No vendés una chomba, vendés
                  pertenencia.
                </p>
              </div>

              <div className="bg-slate-100 p-6 rounded-lg">
                <h4 className="font-bold text-lg text-blue-900 mb-3">
                  Exclusividad Controlada
                </h4>
                <p>
                  No sobreproducir. La escasez genera deseo y mantiene el valor
                  premium.
                </p>
              </div>

              <div className="bg-slate-100 p-6 rounded-lg">
                <h4 className="font-bold text-lg text-blue-900 mb-3">
                  Relaciones con Clubes
                </h4>
                <p>
                  Los clubes son tus embajadores naturales. Cuidá esas
                  relaciones.
                </p>
              </div>
            </div>
          </section>

          <div className="mt-12 pt-8 border-t-2 border-blue-900 text-center text-gray-600">
            <p className="font-bold text-blue-900 text-xl mb-2">DATRI</p>
            <p>Indumentaria Rugby Premium | Rosario, Argentina</p>
            <p className="text-sm mt-4">Plan Estratégico 2025</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatriRugbyPlan;
