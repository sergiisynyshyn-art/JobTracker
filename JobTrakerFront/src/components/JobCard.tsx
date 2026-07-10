interface JobCardProps {
  id: number;
  title: string;
  company: string;
  status: string;
  onDelete: (id: number) => void;
  onStatusChange: (id: number, newStatus: string) => void;
  isLoading?: boolean;
}

const getStatusStyles = (status: string) => {
  switch (status) {
    case "APPLIED":
      return "status-applied";
    case "INTERVIEW":
      return "status-interview";
    case "OFFER":
      return "status-offer";
    case "REJECTED":
      return "status-rejected";
    default:
      return "status-applied";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "APPLIED":
      return "📤";
    case "INTERVIEW":
      return "👤";
    case "OFFER":
      return "🎉";
    case "REJECTED":
      return "❌";
    default:
      return "📋";
  }
};

export default function JobCard({
  id,
  title,
  company,
  status,
  onDelete,
  onStatusChange,
  isLoading = false,
}: JobCardProps) {
  return (
    <div className="card p-6 group">
      {/* Encabezado */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors">
            {title}
          </h3>
          <p className="text-sm text-neutral-600 mt-1">{company}</p>
        </div>

        {/* Botón Eliminar */}
        <button
          onClick={() => onDelete(id)}
          disabled={isLoading}
          className="btn-danger ml-4"
          title="Eliminar"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m-7 0V5a2 2 0 012-2h3a2 2 0 012 2v2"
            />
          </svg>
        </button>
      </div>

      {/* Separador */}
      <div className="h-px bg-neutral-200 mb-4"></div>

      {/* Estado y Selector */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{getStatusIcon(status)}</span>
          <span className={getStatusStyles(status)}>
            {status}
          </span>
        </div>

        {/* Select de Estado */}
        <select
          value={status}
          onChange={(e) => {
            if (e.target.value !== status) {
              onStatusChange(id, e.target.value);
            }
          }}
          disabled={isLoading}
          className={`px-3 py-2 text-sm font-medium rounded-lg border border-primary-300 bg-white text-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer transition-all duration-200 ${
            isLoading ? "opacity-50 cursor-not-allowed" : "hover:bg-primary-50"
          }`}
        >
          <option value="APPLIED">APPLIED</option>
          <option value="INTERVIEW">INTERVIEW</option>
          <option value="OFFER">OFFER</option>
          <option value="REJECTED">REJECTED</option>
        </select>
      </div>

      {/* Indicador de carga */}
      {isLoading && (
        <div className="mt-3 animate-pulse-soft text-xs text-primary-600">
          Actualizando...
        </div>
      )}
    </div>
  );
}
