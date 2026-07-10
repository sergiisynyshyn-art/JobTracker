interface StatusSelectorProps {
  currentStatus: string;
  onStatusChange: (newStatus: string) => void;
  isLoading?: boolean;
}

const STATUS_OPTIONS = ["APPLIED", "INTERVIEW", "OFFER", "REJECTED"];

export default function StatusSelector({
  currentStatus,
  onStatusChange,
  isLoading = false,
}: StatusSelectorProps) {
  return (
    <select
      value={currentStatus}
      onChange={(e) => {
        if (e.target.value !== currentStatus) {
          onStatusChange(e.target.value);
        }
      }}
      disabled={isLoading}
      className="mt-3 px-3 py-2 text-sm font-medium rounded-lg border border-blue-300 bg-white text-blue-700 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition"
    >
      {STATUS_OPTIONS.map((status) => (
        <option key={status} value={status}>
          {status}
        </option>
      ))}
    </select>
  );
}
