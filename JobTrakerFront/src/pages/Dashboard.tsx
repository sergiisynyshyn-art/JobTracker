import { useEffect, useState } from "react";
import { getJobs } from "../services/api";

interface Job {
  id: number;
  title: string;
  company: string;
  status: string;
}

interface DashboardStats {
  total: number;
  applied: number;
  interview: number;
  offer: number;
  rejected: number;
}

export default function Dashboard() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    total: 0,
    applied: 0,
    interview: 0,
    offer: 0,
    rejected: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getJobs();
        setJobs(data);

        const newStats = {
          total: data.length,
          applied: data.filter((j: Job) => j.status === "APPLIED").length,
          interview: data.filter((j: Job) => j.status === "INTERVIEW").length,
          offer: data.filter((j: Job) => j.status === "OFFER").length,
          rejected: data.filter((j: Job) => j.status === "REJECTED").length,
        };
        setStats(newStats);
      } catch (err) {
        console.error("Error al cargar datos del dashboard:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const StatCard = ({
    icon,
    label,
    value,
    bgColor,
  }: {
    icon: string;
    label: string;
    value: number;
    bgColor: string;
  }) => (
    <div className={`card p-6 ${bgColor} hover:shadow-soft-lg transition-all`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-neutral-600">{label}</p>
          <p className="text-3xl font-bold text-neutral-900 mt-2">{value}</p>
        </div>
        <span className="text-4xl">{icon}</span>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="p-8 text-center">
        <p className="text-neutral-600">Cargando dashboard...</p>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900 flex items-center gap-2">
          📊 Dashboard
        </h1>
        <p className="text-neutral-600 mt-1">
          Resumen de tu búsqueda de empleo
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          icon="📋"
          label="Total de trabajos"
          value={stats.total}
          bgColor="bg-gradient-to-br from-neutral-50 to-neutral-100"
        />

        <StatCard
          icon="📤"
          label="Aplicados"
          value={stats.applied}
          bgColor="bg-gradient-to-br from-primary-50 to-primary-100"
        />

        <StatCard
          icon="👤"
          label="Entrevistas"
          value={stats.interview}
          bgColor="bg-gradient-to-br from-blue-50 to-blue-100"
        />

        <StatCard
          icon="🎉"
          label="Ofertas"
          value={stats.offer}
          bgColor="bg-gradient-to-br from-success-50 to-success-100"
        />

        <StatCard
          icon="❌"
          label="Rechazados"
          value={stats.rejected}
          bgColor="bg-gradient-to-br from-red-50 to-red-100"
        />
      </div>

      {/* Recent Applications */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-neutral-900 mb-4 flex items-center gap-2">
          🕐 Aplicaciones recientes
        </h2>

        {jobs.length === 0 ? (
          <p className="text-neutral-600 py-8 text-center">
            No hay trabajos registrados aún. ¡Comienza a añadir!
          </p>
        ) : (
          <div className="space-y-3">
            {jobs.slice(-5).map((job) => (
              <div
                key={job.id}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-neutral-50 transition-colors"
              >
                <div>
                  <p className="font-medium text-neutral-900">{job.title}</p>
                  <p className="text-sm text-neutral-600">{job.company}</p>
                </div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-700">
                  {job.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card p-6 bg-gradient-to-br from-primary-50 to-primary-100">
          <h3 className="text-lg font-semibold text-primary-900 mb-2">
            📈 Tasa de éxito
          </h3>
          <p className="text-3xl font-bold text-primary-700">
            {stats.total > 0
              ? Math.round(((stats.offer + stats.interview) / stats.total) * 100)
              : 0}
            %
          </p>
          <p className="text-sm text-primary-600 mt-1">
            Entrevistas + Ofertas sobre total de aplicaciones
          </p>
        </div>

        <div className="card p-6 bg-gradient-to-br from-success-50 to-success-100">
          <h3 className="text-lg font-semibold text-success-900 mb-2">
            💼 Conversión
          </h3>
          <p className="text-3xl font-bold text-success-700">
            {stats.interview > 0
              ? Math.round((stats.offer / stats.interview) * 100)
              : 0}
            %
          </p>
          <p className="text-sm text-success-600 mt-1">
            Ofertas recibidas de entrevistas
          </p>
        </div>
      </div>
    </div>
  );
}
