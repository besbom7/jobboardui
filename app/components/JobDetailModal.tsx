"use client";

import { useRouter } from "next/navigation";
import { Job } from "../types/job";

interface JobDetailModalProps {
  job: Job | null;
}

function formatSalary(min: number | null, max: number | null): string {
  if (!min && !max) return "Not specified";
  const format = (n: number) => `฿${n.toLocaleString()}`;
  if (min && max) return `${format(min)} – ${format(max)} / month`;
  if (min) return `${format(min)}+ / month`;
  return `Up to ${format(max!)} / month`;
}

export default function JobDetailModal({ job }: JobDetailModalProps) {
  const router = useRouter();

  return (
    <div
      className="modal fade"
      id="jobDetailModal"
      tabIndex={-1}
      aria-labelledby="jobDetailModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg">
        <div className="modal-content rounded-4">
          <div className="modal-header m-popup-header">
            <h5 className="modal-title fw-bold" id="jobDetailModalLabel">
              {job?.title}
            </h5>
            <button
              type="button"
              className="m-popup-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            >✕</button>
          </div>

          <div className="modal-body">
            {job && (
              <>
                <div className="d-flex flex-wrap gap-2 mb-4">
                  <span className="m-card-dept fw-semibold">{job.department}</span>
                  <span className="m-card-type fw-semibold">{job.employmentType}</span>
                  <span className="m-card-location fw-semibold">{job.location}</span>
                </div>

                <div className="mb-4 m-popup-section">
                  <h4>Salary Range</h4>
                  <p>
                    {formatSalary(job.salaryMin, job.salaryMax)}
                  </p>
                </div>

                <div className="mb-4 m-popup-section">
                  <h4>Job Description</h4>
                  <p>{job.description}</p>
                </div>

                <div className="mb-3 m-popup-section">
                  <h4>Requirements</h4>
                  <ul className="mb-0 px-4">
                    {job.requirements.split("\n").map((req, index) => (
                      <li key={index}>{req.replace(/^[-•]\s*/, "")}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>

          {/* Footer */}
          <div className="modal-footer">
            <button
              className="m-apply-btn"
              data-bs-dismiss="modal"
              aria-label="Close"
              onClick={() => router.push(`/jobs/${job?.id}`)}
            >
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
