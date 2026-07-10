import { deleteJobApi, getJobs, updateJobStatusApi } from "../services/api";
import { useEffect, useState } from "react";
import JobCard from "../components/JobCard";

interface Job {
  id: number;
  title: string;
  company: string;
  status: string;
}

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [filterStatus, setFilterStatus] = useState<string | null>(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const data = await getJobs();
        setJobs(data);
        setError(null);
      } catch (err) {
        setError("Error al cargar los trabajos");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  async function handleDelete(id: number) {
    try {
      await deleteJobApi(id);
      setJobs((prev) => prev.filter((job) => job.id !== id));
    } catch (err) {
      console.error(err);
      alert("Error al borrar el trabajo");
    }
  }

  async function handleStatusChange(id: number, newStatus: string) {
    console.log("🟡 [JobsPage] handleStatusChange llamado con:", { id, newStatus });

    const job = jobs.find((j) => j.id === id);
    if (!job) {
      console.error("🔴 [JobsPage] Job no encontrado con ID:", id);
      alert("Job no encontrado");
      return;
    }

    console.log("🟡 [JobsPage] Job encontrado:", job);

    try {
      setUpdatingId(id);
      console.log("🟡 [JobsPage] Llamando updateJobStatusApi...");
      await updateJobStatusApi(id, newStatus, job);

      console.log("🟢 [JobsPage] PUT exitoso, actualizando estado local...");
      setJobs((prev) =>
        prev.map((j) => (j.id === id ? { ...j, status: newStatus } : j)),
      );
      console.log("🟢 [JobsPage] Estado local actualizado");
      alert("✅ Estado actualizado correctamente");
    } catch (err) {
      console.error("🔴 [JobsPage] Error actualizando estado:", err);
      alert(
        "❌ Error al actualizar el estado: " +
          (err instanceof Error ? err.message : "Desconocido"),
      );
    } finally {
      setUpdatingId(null);
    }
  }

  const filteredJobs = filterStatus
    ? jobs.filter((job) => job.status === filterStatus)
    : jobs;

  if (loading) {
    return (
      <div className="p-8 text-center">
        <p className="text-neutral-600">Cargando tus trabajos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900 flex items-center gap-2">
          💼 Mis trabajos
        </h1>
        <p className="text-neutral-600 mt-1">
          Total: <strong>{jobs.length}</strong> aplicaciones
        </p>
      </div>

      {/* Filtros */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setFilterStatus(null)}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
            filterStatus === null
              ? "bg-primary-500 text-white shadow-soft"
              : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
          }`}
        >
          📋 Todos ({jobs.length})
        </button>
        <button
          onClick={() => setFilterStatus("APPLIED")}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
            filterStatus === "APPLIED"
              ? "bg-primary-500 text-white shadow-soft"
              : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
          }`}
        >
          📤 Aplicados ({jobs.filter((j) => j.status === "APPLIED").length})
        </button>
        <button
          onClick={() => setFilterStatus("INTERVIEW")}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
            filterStatus === "INTERVIEW"
              ? "bg-primary-500 text-white shadow-soft"
              : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
          }`}
        >
          👤 Entrevistas ({jobs.filter((j) => j.status === "INTERVIEW").length})
        </button>
        <button
          onClick={() => setFilterStatus("OFFER")}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
            filterStatus === "OFFER"
              ? "bg-success-500 text-white shadow-soft"
              : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
          }`}
        >
          🎉 Ofertas ({jobs.filter((j) => j.status === "OFFER").length})
        </button>
        <button
          onClick={() => setFilterStatus("REJECTED")}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
            filterStatus === "REJECTED"
              ? "bg-red-500 text-white shadow-soft"
              : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
          }`}
        >
          ❌ Rechazados ({jobs.filter((j) => j.status === "REJECTED").length})
        </button>
      </div>

      {/* Lista de Trabajos */}
      {filteredJobs.length === 0 ? (
        <div className="card p-12 text-center bg-gradient-to-br from-neutral-50 to-neutral-100">
          <p className="text-5xl mb-4">📭</p>
          <p className="text-xl font-semibold text-neutral-900">
            {filterStatus
              ? `No hay trabajos ${filterStatus.toLowerCase()}`
              : "No hay trabajos registrados"}
          </p>
          <p className="text-neutral-600 mt-2">
            {filterStatus
              ? "Intenta con otro filtro"
              : "¡Comienza a añadir tus aplicaciones!"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              id={job.id}
              title={job.title}
              company={job.company}
              status={job.status}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
              isLoading={updatingId === job.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
