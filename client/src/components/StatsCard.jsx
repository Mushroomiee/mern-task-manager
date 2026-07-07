import {
  ClipboardList,
  Clock3,
  LoaderCircle,
  CircleCheckBig,
} from "lucide-react";

function StatsCard({ title, value, color }) {
  const iconMap = {
    "Total Tasks": <ClipboardList size={42} />,
    Pending: <Clock3 size={42} />,
    "In Progress": <LoaderCircle size={42} />,
    Completed: <CircleCheckBig size={42} />,
  };

  const bgMap = {
    "text-blue-600": "from-blue-500 to-blue-700",
    "text-orange-500": "from-orange-400 to-orange-600",
    "text-yellow-500": "from-yellow-400 to-yellow-600",
    "text-green-600": "from-green-500 to-green-700",
  };

  return (
    <div
      className={`
        bg-gradient-to-r
        ${bgMap[color]}
        rounded-2xl
        p-5 sm:p-6
        text-white
        shadow-lg
        hover:shadow-2xl
        hover:-translate-y-1
        transition-all
        duration-300
      `}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm sm:text-base text-white/80">{title}</p>

          <h2 className="text-3xl sm:text-4xl font-bold mt-2">{value}</h2>
        </div>

        <div className="opacity-80">{iconMap[title]}</div>
      </div>
    </div>
  );
}

export default StatsCard;
