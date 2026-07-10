import JobForm from "../components/JobForm";

export default function AddJob() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 flex items-center gap-2">
          ➕ Añadir nuevo trabajo
        </h1>
        <p className="text-neutral-600 mt-2">
          Registra una nueva solicitud de empleo en tu tracker
        </p>
      </div>

      <JobForm />
    </div>
  );
}
