export default function SprintSummary({ sprint, progress, done, total }) {
  if (!sprint) {
    return (
      <div className="bg-white rounded-2xl shadow p-6">
        <p>No active sprint</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h3 className="text-lg font-semibold mb-2">Active Sprint</h3>

      <p className="text-lg font-medium">{sprint.name}</p>

      <div className="w-full bg-gray-200 rounded-full h-3 mt-3">
        <div
          className="bg-green-500 h-3 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="text-sm mt-2">
        {done} / {total} issues completed
      </p>
    </div>
  );
}