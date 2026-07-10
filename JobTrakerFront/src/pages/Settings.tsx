export default function Settings() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900 flex items-center gap-2">
          ⚙️ Configuración
        </h1>
        <p className="text-neutral-600 mt-1">
          Personaliza tu experiencia en JobTracker
        </p>
      </div>

      {/* Preferencias */}
      <div className="card p-8 max-w-2xl">
        <h2 className="text-2xl font-semibold text-neutral-900 mb-6">
          Preferencias
        </h2>

        <div className="space-y-4">
          {/* Opción 1 */}
          <label className="flex items-center gap-3 p-4 rounded-lg hover:bg-neutral-50 cursor-pointer transition-colors">
            <input
              type="checkbox"
              defaultChecked={false}
              className="w-5 h-5 text-primary-600 rounded cursor-pointer"
            />
            <div className="flex-1">
              <p className="font-medium text-neutral-900">Modo oscuro</p>
              <p className="text-sm text-neutral-600">
                Próximamente disponible
              </p>
            </div>
          </label>

          {/* Opción 2 */}
          <label className="flex items-center gap-3 p-4 rounded-lg hover:bg-neutral-50 cursor-pointer transition-colors">
            <input
              type="checkbox"
              defaultChecked={false}
              className="w-5 h-5 text-primary-600 rounded cursor-pointer"
            />
            <div className="flex-1">
              <p className="font-medium text-neutral-900">
                Notificaciones por email
              </p>
              <p className="text-sm text-neutral-600">
                Recibe alertas de cambios en tus aplicaciones
              </p>
            </div>
          </label>

          {/* Opción 3 */}
          <label className="flex items-center gap-3 p-4 rounded-lg hover:bg-neutral-50 cursor-pointer transition-colors">
            <input
              type="checkbox"
              defaultChecked={true}
              className="w-5 h-5 text-primary-600 rounded cursor-pointer"
            />
            <div className="flex-1">
              <p className="font-medium text-neutral-900">
                Mostrar estadísticas en dashboard
              </p>
              <p className="text-sm text-neutral-600">
                Ver gráficos y análisis de tu búsqueda
              </p>
            </div>
          </label>
        </div>

        {/* Botones de Acción */}
        <div className="mt-8 pt-6 border-t border-neutral-200 flex gap-3">
          <button className="btn-primary">💾 Guardar cambios</button>
          <button className="btn-secondary">↩️ Cancelar</button>
        </div>
      </div>

      {/* Sección de Peligro */}
      <div className="card p-8 max-w-2xl border-red-200 bg-red-50">
        <h2 className="text-2xl font-semibold text-red-900 mb-4">
          ⚠️ Zona peligrosa
        </h2>

        <p className="text-red-700 mb-4">
          Estas acciones no se pueden deshacer. Por favor, procede con cuidado.
        </p>

        <button className="px-4 py-2.5 rounded-lg font-medium text-white bg-red-600 hover:bg-red-700 transition-colors duration-200 shadow-soft hover:shadow-soft-lg">
          🗑️ Eliminar todos los datos
        </button>
      </div>

      {/* Información */}
      <div className="card p-8 max-w-2xl bg-gradient-to-br from-primary-50 to-primary-100">
        <h3 className="text-lg font-semibold text-primary-900 mb-2">
          ℹ️ Información de la aplicación
        </h3>
        <div className="space-y-2 text-primary-700">
          <p>
            <strong>Versión:</strong> 1.0.0
          </p>
          <p>
            <strong>Última actualización:</strong> 2026
          </p>
          <p>
            <strong>Estado:</strong> ✅ En línea
          </p>
        </div>
      </div>
    </div>
  );
}
