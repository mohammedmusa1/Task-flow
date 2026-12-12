import api from "./api";

export const taskService = {
  async list(params = {}) {
    const cleaned = Object.fromEntries(
      Object.entries(params).filter(
        ([, val]) => val !== undefined && val !== null && val !== ""
      )
    );
    const { data } = await api.get("/tasks", { params: cleaned });
    return {
      tasks: data.data.tasks,
      categories: data.data.categories || [],
      pagination: data.meta,
    };
  },

  async getById(id) {
    const { data } = await api.get(`/tasks/${id}`);
    return data.data.task;
  },

  async create(payload) {
    const { data } = await api.post("/tasks", payload);
    return data.data.task;
  },

  async update(id, payload) {
    const { data } = await api.put(`/tasks/${id}`, payload);
    return data.data.task;
  },

  async updateStatus(id, status, position) {
    const { data } = await api.patch(`/tasks/${id}/status`, {
      status,
      ...(typeof position === "number" ? { position } : {}),
    });
    return data.data.task;
  },

  async remove(id) {
    const { data } = await api.delete(`/tasks/${id}`);
    return data;
  },
};
