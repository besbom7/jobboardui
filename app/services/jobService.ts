import { Job } from "../types/job";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_API_URL || "http://localhost:5167";

interface GetJobsParams {
  search?: string;
  department?: string;
  type?: string;
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    try {
      const body = await res.json();
      throw new Error(body.error || `Error ${res.status}: ${res.statusText}`);
    } catch (error) {
      if (error instanceof Error) throw error;
      throw new Error(`Error ${res.status}: ${res.statusText}`);
    }
  }
  return await res.json();
}

export const jobService = {
  async getJobs(params?: GetJobsParams): Promise<Job[]> {
    const query = new URLSearchParams();

    if (params?.search) query.append("search", params.search);
    if (params?.department) query.append("department", params.department);
    if (params?.type) query.append("type", params.type);

    const queryString = query.toString();
    const url = `${BASE_URL}/api/jobs${queryString ? `?${queryString}` : ""}`;

    const res = await fetch(url);
    return handleResponse<Job[]>(res);
  },

  async getJobById(id: number): Promise<Job> {
    const res = await fetch(`${BASE_URL}/api/jobs/${id}`);
    return handleResponse<Job>(res);
  },

  async getDepartments(): Promise<string[]> {
    const res = await fetch(`${BASE_URL}/api/jobs/departments`);
    return handleResponse<string[]>(res);
  },
};
