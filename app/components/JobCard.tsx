"use client";

import { Job } from "../types/job";

interface JobCardProps {
  job: Job;
  onClick: (job: Job) => void;
}

function formatSalary(min: number | null, max: number | null): string {
  if (!min && !max) return "-";
  const format = (n: number) => `฿${n.toLocaleString()}`;
  if (min && max) return `${format(min)} – ${format(max)}`;
  if (min) return `${format(min)}+`;
  return `Up to ${format(max!)}`;
}

function formatSalaryShort(min: number | null, max: number | null): string {
  if (!min && !max) return "-";
  const format = (n: number) => {
    if (n >= 1000) return `฿${Math.round(n / 1000)}k`;
    return `฿${n}`;
  };
  if (min && max) return `${format(min)}–${format(max)}`;
  if (min) return `${format(min)}+`;
  return `Up to ${format(max!)}`;
}

function formatPostedDate(dateStr: string): string {
  const posted = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - posted.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "1 day ago";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7);
    return weeks === 1 ? "1 week ago" : `${weeks} weeks ago`;
  }
  const months = Math.floor(diffDays / 30);
  return months === 1 ? "1 month ago" : `${months} months ago`;
}

export default function JobCard({ job, onClick }: JobCardProps) {
  return (
    <div
      className="card h-100 shadow-sm job-card"
      role="button"
      tabIndex={0}
      onClick={() => onClick(job)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick(job);
        }
      }}
    >
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between mb-2 d-none d-sm-block">
          <span className="m-card-dept">{job.department}</span>
          <span className="m-card-type">{job.employmentType}</span>
        </div>

        <h5 className="card-title fs-5 fw-bold">{job.title}</h5>

        <div className="text-muted small mb-3 fs-7">
          <span>📍 {job.location}</span>
          <span className="ms-3">🏢 {job.department} Team</span>
        </div>

        <div className="mt-auto d-flex justify-content-start justify-content-sm-between align-items-center gap-2 gap-sm-0">
          <span className="m-card-dept d-block d-sm-none">{job.department}</span>
          <span className="m-card-type d-block d-sm-none">{job.employmentType}</span>
          <span className="m-card-salary d-none d-sm-block">
            {formatSalary(job.salaryMin, job.salaryMax)}
          </span>
          <span className="m-card-salary d-block d-sm-none ">
            {formatSalaryShort(job.salaryMin, job.salaryMax)}
          </span>
          <span className="text-muted small d-none d-sm-block">
            {formatPostedDate(job.postedDate)}
          </span>
        </div>
      </div>
      <hr className="d-block d-sm-none my-0" />
    </div>
  );
}
