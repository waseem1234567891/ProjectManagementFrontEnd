export default function EpicProgressCard({ epics }) {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h3 className="text-lg font-semibold mb-2">Epic Progress</h3>

      {epics.length ? (
        epics.map((epic) => (
          <div key={epic.id} className="mb-4">
            <p className="font-medium">
              {epic.name} ({epic.done}/{epic.total})
            </p>

            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-blue-500 h-3 rounded-full"
                style={{ width: `${epic.progress}%` }}
              />
            </div>
          </div>
        ))
      ) : (
        <p className="text-gray-500">No epics found</p>
      )}
    </div>
  );
}