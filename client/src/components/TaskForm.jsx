import { useEffect, useState } from "react";
import { PlusCircle, Save, X } from "lucide-react";
import { toast } from "react-toastify";

import { createTask, updateTask } from "../services/taskService";

function TaskForm({ onTaskCreated, editingTask, clearEditing }) {
  const emptyForm = {
    title: "",
    description: "",
    status: "Pending",
    priority: "Medium",
    dueDate: "",
  };

  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title || "",
        description: editingTask.description || "",
        status: editingTask.status || "Pending",
        priority: editingTask.priority || "Medium",
        dueDate: editingTask.dueDate
          ? editingTask.dueDate.substring(0, 10)
          : "",
      });
    } else {
      setFormData(emptyForm);
    }
  }, [editingTask]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingTask) {
        await updateTask(editingTask._id, formData);
        toast.success("Task updated successfully!");
      } else {
        await createTask(formData);
        toast.success("Task created successfully!");
      }

      setFormData(emptyForm);

      if (clearEditing) {
        clearEditing();
      }

      onTaskCreated();
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong.");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-5 sm:p-8 mb-8">
      <div className="flex items-center gap-3 mb-6">
        {editingTask ? (
          <Save className="text-blue-600" size={28} />
        ) : (
          <PlusCircle className="text-blue-600" size={28} />
        )}

        <h2 className="text-2xl font-bold">
          {editingTask ? "Edit Task" : "Add New Task"}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={formData.title}
          onChange={handleChange}
          className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <textarea
          name="description"
          placeholder="Task Description"
          rows="4"
          value={formData.description}
          onChange={handleChange}
          className="w-full border rounded-lg p-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>

          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition w-full sm:w-auto"
          >
            {editingTask ? (
              <>
                <Save size={18} />
                Update Task
              </>
            ) : (
              <>
                <PlusCircle size={18} />
                Add Task
              </>
            )}
          </button>

          {editingTask && (
            <button
              type="button"
              onClick={clearEditing}
              className="flex items-center justify-center gap-2 bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg transition w-full sm:w-auto"
            >
              <X size={18} />
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default TaskForm;
