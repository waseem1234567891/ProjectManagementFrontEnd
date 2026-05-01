import { useNavigate } from "react-router-dom";

export default function Breadcrumbs({ items }) {
  const navigate = useNavigate();

  return (
    <div className="text-sm text-gray-500 mb-3 flex flex-wrap items-center gap-1">
      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-1">
          {item.onClick ? (
            <button
              onClick={item.onClick}
              className="hover:underline text-blue-600"
            >
              {item.label}
            </button>
          ) : (
            <span className="font-medium text-gray-700">
              {item.label}
            </span>
          )}

          {index < items.length - 1 && (
            <span className="text-gray-400">/</span>
          )}
        </span>
      ))}
    </div>
  );
}