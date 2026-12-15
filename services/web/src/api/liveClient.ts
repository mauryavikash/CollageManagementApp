import axios from "axios";
import type { DashboardData, ModulePayload } from "../types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000/api"
});

export async function fetchDashboard(): Promise<DashboardData> {
  const { data } = await api.get<DashboardData>("/analytics/dashboard");
  return data;
}

export async function fetchStudents() {
  const { data } = await api.get("/students");
  return data;
}

export async function fetchTeachers() {
  const { data } = await api.get("/teachers");
  return data;
}

export async function fetchModule(endpoint: string): Promise<ModulePayload> {
  const { data } = await api.get<ModulePayload>(endpoint);
  return data;
}

export async function fetchRecords(endpoint: string) {
  const { data } = await api.get(endpoint);
  return data as Record<string, unknown>[];
}

export async function createRecord(endpoint: string, payload: Record<string, unknown>) {
  const { data } = await api.post(endpoint, payload);
  return data as Record<string, unknown>;
}

export async function updateRecord(endpoint: string, id: number, payload: Record<string, unknown>) {
  const { data } = await api.put(`${endpoint}/${id}`, payload);
  return data as Record<string, unknown>;
}

export async function deleteRecord(endpoint: string, id: number) {
  const { data } = await api.delete(`${endpoint}/${id}`);
  return data as Record<string, unknown>;
}
