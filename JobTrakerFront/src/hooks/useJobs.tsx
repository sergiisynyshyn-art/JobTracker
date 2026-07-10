import { useEffect, useState } from "react";
import { getJobs, createJobApi, deleteJobApi } from "../services/api";

export interface Job {
  id: number;
  title: string;
  company: string;
  status: string;
}

export function useJobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function refreshJobs() {
    setLoading(true);
    try {
      const data = await getJobs();
      setJobs(data);
    } catch {
      setError("Error loading jobs");
    } finally {
      setLoading(false);
    }
  }

  async function createJob(job: Omit<Job, "id">) {
    try {
      const newJob = await createJobApi(job);
      setJobs((prev) => [...prev, newJob]); // añade el nuevo job a la lista
      return newJob;
    } catch {
      throw new Error("Error creating job");
    }
  }
  async function deleteJob(id: number) {
    try {
      await deleteJobApi(id);
      setJobs((prev) => prev.filter((job) => job.id !== id));
    } catch {
      throw new Error("Error deleting job");
    }
  }

  useEffect(() => {
    refreshJobs();
  }, []);

  return { jobs, loading, error, createJob, refreshJobs, deleteJob };
}
