import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

function TaskChart({ tasks }) {
  const pending = tasks.filter((task) => task.status === "Pending").length;

  const progress = tasks.filter((task) => task.status === "In Progress").length;

  const completed = tasks.filter((task) => task.status === "Completed").length;

  const data = {
    labels: ["Pending", "In Progress", "Completed"],
    datasets: [
      {
        label: "Tasks",
        data: [pending, progress, completed],
        backgroundColor: ["#f97316", "#3b82f6", "#22c55e"],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-xl font-bold mb-6">Task Status Overview</h2>

      <div className="w-full flex justify-center">
        <div className="w-64 h-64 md:w-72 md:h-72">
          <Pie data={data} options={options} />
        </div>
      </div>
    </div>
  );
}

export default TaskChart;
