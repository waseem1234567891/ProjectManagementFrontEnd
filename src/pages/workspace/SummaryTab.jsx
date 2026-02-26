export default function SummaryTab({ workspace }) {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h2 className="text-lg font-semibold mb-2">Workspace Summary</h2>
      <p><strong>Name:</strong> {workspace.name}</p>
      <p><strong>Description:</strong> {workspace.description}</p>
    </div>
  );
}
