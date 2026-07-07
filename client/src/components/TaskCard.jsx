import { Pencil, Trash2, CalendarDays, Flag, CircleDashed } from "lucide-react";

import { toast } from "react-toastify";
import { deleteTask } from "../services/taskService";

function TaskCard({ task, onDelete, onEdit }) {
  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?",
    );

    if (!confirmDelete) return;

    try {
      await deleteTask(task._id);

      toast.success("Task deleted successfully!");

      onDelete();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete task");
    }
  };

  const priorityColor = {
    Low: "bg-green-100 text-green-700",
    Medium: "bg-yellow-100 text-yellow-700",
    High: "bg-red-100 text-red-700",
  };

  const statusColor = {
    Pending: "bg-orange-100 text-orange-700",
    "In Progress": "bg-blue-100 text-blue-700",
    Completed: "bg-green-100 text-green-700",
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 overflow-hidden">
      {/* Header */}

      <div className="p-5">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-xl font-bold text-gray-800">{task.title}</h2>

            <p className="text-gray-500 mt-2 line-clamp-3">
              {task.description || "No description provided."}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onEdit(task)}
              className="p-2 rounded-lg hover:bg-blue-100 transition"
            >
              <Pencil size={18} className="text-blue-600" />
            </button>

            <button
              onClick={handleDelete}
              className="p-2 rounded-lg hover:bg-red-100 transition"
            >
              <Trash2 size={18} className="text-red-600" />
            </button>
          </div>
        </div>

        {/* Badges */}

        <div className="flex flex-wrap gap-3 mt-5">
          <span
            className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${statusColor[task.status]}`}
          >
            <CircleDashed size={15} />
            {task.status}
          </span>

          <span
            className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${priorityColor[task.priority]}`}
          >
            <Flag size={15} />
            {task.priority}
          </span>
        </div>
      </div>

      {/* Footer */}

      <div className="bg-gray-50 border-t px-5 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2 text-gray-500 text-sm">
          <CalendarDays size={16} />

          {task.dueDate
            ? new Date(task.dueDate).toLocaleDateString()
            : "No due date"}
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
