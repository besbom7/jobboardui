"use client";

import { Job } from "../types/job";
import JobCard from "./JobCard";

interface JobCardGridProps {
  jobs: Job[];
  onCardClick: (job: Job) => void;
}

export default function JobCardGrid({ jobs, onCardClick }: JobCardGridProps) {
  if (jobs.length === 0) {
    return (
      <div className="container my-1 my-sm-4">
        <div className="text-center text-muted py-5">
          <h5>No jobs found</h5>
          <p>Try adjusting your search or filters.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-1 my-sm-4">
      <div className="row g-4">
        {jobs.map((job) => (
          <div key={job.id} className="col-12 col-md-6">
            <JobCard job={job} onClick={onCardClick} />
          </div>
        ))}
      </div>
    </div>
  );
}
