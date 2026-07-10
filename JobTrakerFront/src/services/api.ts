const API_URL = "http://localhost:8080/api/jobs";

interface Job {
  id: number;
  title: string;
  company: string;
  status: string;
}

export async function getJobs() {
  const res = await fetch(API_URL);
  return res.json();
}
export async function createJobApi(job: {
  title: string;
  company: string;
  status: string;
}) {
  const res = await fetch("http://localhost:8080/api/jobs/createJob", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(job),
  });

  if (!res.ok) throw new Error("Error creating job");

  return res.json();
}
export async function deleteJobApi(id: number) {
  const res = await fetch(`http://localhost:8080/api/jobs/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Error deleting job");
}
export async function updateJobStatusApi(
  id: number,
  newStatus: string,
  job: Job,
) {
  const payload = {
    title: job.title,
    company: job.company,
    status: newStatus,
  };

  console.log("🔵 [API] Enviando PUT a:", `http://localhost:8080/api/jobs/${id}`);
  console.log("🔵 [API] Payload:", payload);

  const res = await fetch(`http://localhost:8080/api/jobs/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  console.log("🔵 [API] Response status:", res.status);
  
  if (!res.ok) {
    const errorText = await res.text();
    console.error("🔴 [API] Error response:", errorText);
    throw new Error("Error updating job");
  }
  
  const data = await res.json();
  console.log("🟢 [API] Success response:", data);
  return data;
}
