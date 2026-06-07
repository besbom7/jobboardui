"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useLoading } from "../../contexts/LoadingContext";
import { jobService } from "../../services/jobService";
import { Job } from "../../types/job";

function formatSalary(min: number | null, max: number | null): string {
  if (!min && !max) return "Not specified";
  const format = (n: number) => `฿${n.toLocaleString()}`;
  if (min && max) return `${format(min)} – ${format(max)}`;
  if (min) return `${format(min)}+`;
  return `Up to ${format(max!)}`;
}

function formatPostedDate(dateStr: string): string {
  const posted = new Date(dateStr);
  return posted.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { showLoading } = useLoading();
  const [job, setJob] = useState<Job | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const id = Number(params.id);
    if (!id) return;

    const loadJob = async () => {
      showLoading(true);
      try {
        const data = await jobService.getJobById(id);
        setJob(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load job");
      } finally {
        showLoading(false);
      }
    };

    loadJob();
  }, [params.id, showLoading]);

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
        <button className="btn btn-outline-primary" onClick={() => router.push("/")}>
          ← Back to Jobs
        </button>
      </div>
    );
  }

  if (!job) {
    return null;
  }

  return (
    <>
      {/* Hero banner */}
      <div className="job-detail-banner">
        <div className="container">
          <button
            className="btn btn-sm btn-outline-light mb-3"
            onClick={() => router.push("/")}
          >
            ← Back to Jobs
          </button>
          <h2 className="fw-bold text-white mb-2">{job.title}</h2>
          <div className="d-flex flex-wrap gap-2">
            <span className="m-card-dept fw-semibold">{job.department}</span>
            <span className="m-card-type fw-semibold">{job.employmentType}</span>
            <span className="m-card-location fw-semibold">{job.location}</span>
          </div>
        </div>
      </div>

      <div className="container py-4">
        <div className="row">
          {/* Main content */}
          <div className="col-12 col-lg-8 mb-4">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                {/* Description */}
                <div className="mb-4 m-popup-section">
                  <h4>Job Description</h4>
                  <p>{job.description}</p>
                </div>

                <hr />

                {/* Requirements */}
                <div className="mb-2 m-popup-section">
                  <h4>Requirements</h4>
                  <ul className="ps-3">
                    {job.requirements.split("\n").map((req, index) => (
                      <li key={index} className="mb-1">
                        {req.replace(/^[-•]\s*/, "")}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-12 col-lg-4">
            <div className="card shadow-sm border-0 job-detail-sidebar">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-4 h-title">Job Summary</h5>

                <div className="mb-3 m-popup-section">
                  <h4>💰 Salary Range</h4>
                  <p className="fw-semibold mb-0">
                    {formatSalary(job.salaryMin, job.salaryMax)}
                  </p>
                </div>

                <hr />

                <div className="mb-3 m-popup-section">
                  <h4>📍 Location</h4>
                  <p className="mb-0">{job.location}</p>
                </div>

                <hr />

                <div className="mb-3 m-popup-section">
                  <h4>🏢 Department</h4>
                  <p className="mb-0">{job.department}</p>
                </div>

                <hr />

                <div className="mb-3 m-popup-section">
                  <h4>⏰ Employment Type</h4>
                  <p className="mb-0">{job.employmentType}</p>
                </div>

                <hr />

                <div className="mb-4 m-popup-section">
                  <h4>📅 Posted Date</h4>
                  <p className="mb-0">{formatPostedDate(job.postedDate)}</p>
                </div>

                <button className="m-apply-btn py-2">
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
