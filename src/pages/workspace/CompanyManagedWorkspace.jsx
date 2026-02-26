export default function CompanyManagedWorkspace({ workspace }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{workspace.name}</h1>
      <p className="text-gray-600">Company-managed workspace</p>

      {/* Members + Simple Tasks */}
    </div>
  );
}