export default function NavBar() {
  return (
    <nav className="w-full h-20 bg-white border-b border-neutral-200 shadow-soft flex items-center px-8 sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m7.5-4.5A10.5 10.5 0 1110.5 1.5A10.5 10.5 0 0120 18z"
            />
          </svg>
        </div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
          JobTracker
        </h1>
      </div>

      <div className="ml-auto flex items-center gap-4">
        <div className="text-sm text-neutral-600">
          Bienvenido a tu gestor de empleos
        </div>
      </div>
    </nav>
  );
}
