import { useState } from "react";
import { useJobs } from "../hooks/useJobs";

export default function JobForm() {
  const { createJob, loading } = useJobs();

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState("APPLIED");
  const [errors, setErrors] = useState({ title: "", company: "" });

  const validateForm = () => {
    const newErrors = { title: "", company: "" };
    if (!title.trim()) newErrors.title = "El título es requerido";
    if (!company.trim()) newErrors.company = "La empresa es requerida";
    setErrors(newErrors);
    return !newErrors.title && !newErrors.company;
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      await createJob({ title, company, status });
      setTitle("");
      setCompany("");
      setStatus("APPLIED");
      setErrors({ title: "", company: "" });
      alert("✅ Trabajo creado correctamente");
    } catch (err) {
      alert("❌ Error al crear el trabajo");
      console.error(err);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card p-8 max-w-md mx-auto space-y-6"
    >
      <h2 className="text-xl font-semibold text-neutral-900">
        Crear nuevo trabajo
      </h2>

      {/* Campo Título */}
      <div>
        <label htmlFor="title" className="label-field">
          Título del trabajo *
        </label>
        <input
          id="title"
          type="text"
          placeholder="ej. Senior Developer"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (e.target.value.trim()) setErrors({ ...errors, title: "" });
          }}
          className={`input-field ${errors.title ? "border-red-500 ring-2 ring-red-200" : ""}`}
        />
        {errors.title && (
          <p className="mt-1 text-xs text-red-600">{errors.title}</p>
        )}
      </div>

      {/* Campo Empresa */}
      <div>
        <label htmlFor="company" className="label-field">
          Empresa *
        </label>
        <input
          id="company"
          type="text"
          placeholder="ej. Google"
          value={company}
          onChange={(e) => {
            setCompany(e.target.value);
            if (e.target.value.trim()) setErrors({ ...errors, company: "" });
          }}
          className={`input-field ${errors.company ? "border-red-500 ring-2 ring-red-200" : ""}`}
        />
        {errors.company && (
          <p className="mt-1 text-xs text-red-600">{errors.company}</p>
        )}
      </div>

      {/* Campo Estado */}
      <div>
        <label htmlFor="status" className="label-field">
          Estado inicial
        </label>
        <select
          id="status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="input-field"
        >
          <option value="APPLIED">📤 Aplicado</option>
          <option value="INTERVIEW">👤 Entrevista</option>
          <option value="OFFER">🎉 Oferta</option>
          <option value="REJECTED">❌ Rechazado</option>
        </select>
      </div>

      {/* Botón Submit */}
      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full"
      >
        {loading ? "Guardando..." : "✨ Crear Trabajo"}
      </button>
    </form>
  );
}
