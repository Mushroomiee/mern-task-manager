import API from "./api";

const getToken = () => localStorage.getItem("token");

export const getTasks = async () => {
  const response = await API.get("/tasks", {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  return response.data;
};

export const createTask = async (task) => {
  const response = await API.post("/tasks", task, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  return response.data;
};

export const updateTask = async (id, task) => {
  const response = await API.put(`/tasks/${id}`, task, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  return response.data;
};

export const deleteTask = async (id) => {
  const response = await API.delete(`/tasks/${id}`, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  return response.data;
};
