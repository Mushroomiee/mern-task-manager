import { useEffect, useMemo, useState } from "react";
import { Plus, X } from "lucide-react";

import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import TaskChart from "../components/TaskChart";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import FilterBar from "../components/FilterBar";
import SortBar from "../components/SortBar";

import { getTasks } from "../services/taskService";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [editingTask, setEditingTask] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    if (editingTask) {
      setShowForm(true);
    }
  }, [editingTask]);

  const loadTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      console.error(err);
    }
  };

  // Statistics
  const total = tasks.length;
  const pending = tasks.filter((task) => task.status === "Pending").length;

  const progress = tasks.filter((task) => task.status === "In Progress").length;

  const completed = tasks.filter((task) => task.status === "Completed").length;

  // Search + Filter + Sort
  const filteredTasks = useMemo(() => {
    let result = tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || task.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });

    switch (sortBy) {
      case "oldest":
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;

      case "dueDate":
        result.sort(
          (a, b) =>
            new Date(a.dueDate || "9999-12-31") -
            new Date(b.dueDate || "9999-12-31"),
        );
        break;

      case "priority": {
        const priorityOrder = {
          High: 1,
          Medium: 2,
          Low: 3,
        };

        result.sort(
          (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority],
        );
        break;
      }

      default:
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return result;
  }, [tasks, search, statusFilter, priorityFilter, sortBy]);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Dashboard</h1>

          <p className="text-gray-500 mt-2">
            Manage all your tasks efficiently.
          </p>
        </div>

        {/* Stats + Chart */}

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <StatsCard
                title="Total Tasks"
                value={total}
                color="text-blue-600"
              />

              <StatsCard
                title="Pending"
                value={pending}
                color="text-orange-500"
              />

              <StatsCard
                title="In Progress"
                value={progress}
                color="text-yellow-500"
              />

              <StatsCard
                title="Completed"
                value={completed}
                color="text-green-600"
              />
            </div>
          </div>

          <div>
            <TaskChart tasks={tasks} />
          </div>
        </div>

        {/* Search / Filter / Sort */}

        <div className="mt-8 bg-white rounded-2xl shadow-lg p-6">
          <div className="grid lg:grid-cols-4 gap-4 items-center">
            <input
              type="text"
              placeholder="🔍 Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="lg:col-span-2 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <FilterBar
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              priorityFilter={priorityFilter}
              setPriorityFilter={setPriorityFilter}
            />

            <SortBar sortBy={sortBy} setSortBy={setSortBy} />
          </div>
        </div>

        {/* Add Task Button */}

        <div className="mt-8 flex justify-end">
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl transition"
          >
            {showForm ? (
              <>
                <X size={18} />
                Close Form
              </>
            ) : (
              <>
                <Plus size={18} />
                Add Task
              </>
            )}
          </button>
        </div>

        {/* Form */}

        {showForm && (
          <div className="mt-6">
            <TaskForm
              onTaskCreated={() => {
                loadTasks();
                setShowForm(false);
              }}
              editingTask={editingTask}
              clearEditing={() => {
                setEditingTask(null);
                setShowForm(false);
              }}
            />
          </div>
        )}

        {/* Tasks */}

        <div className="mt-10">
          {filteredTasks.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-10 text-center">
              <h2 className="text-2xl font-bold">No Tasks Found</h2>

              <p className="text-gray-500 mt-2">
                Try changing your search or filters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onDelete={loadTasks}
                  onEdit={setEditingTask}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
