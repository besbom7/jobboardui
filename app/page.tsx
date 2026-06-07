"use client";

import { useState, useEffect } from "react";
import HeroSection from "./components/HeroSection";
import JobFilters from "./components/JobFilters";
import JobCardGrid from "./components/JobCardGrid";
import JobDetailModal from "./components/JobDetailModal";
import { useLoading } from "./contexts/LoadingContext";
import { jobService } from "./services/jobService";
import { Job } from "./types/job";

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [departments, setDepartments] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { showLoading } = useLoading();

  // โหลด jobs และ departments ตอนเปิดหน้า
  useEffect(() => {
    loadJobs();
    loadDepartments();
  }, []);

  const loadJobs = async (searchQuery?: string, department?: string, type?: string) => {
    showLoading(true);
    try {
      const data = await jobService.getJobs({
        search: searchQuery || undefined,
        department: department || undefined,
        type: type || undefined,
      });
      setJobs(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load jobs");
    } finally {
      showLoading(false);
    }
  };

  const loadDepartments = async () => {
    try {
      const data = await jobService.getDepartments();
      setDepartments(data);
    } catch {
      // ถ้าโหลด departments ไม่ได้ ใช้ค่าว่างไปก่อน
    }
  };

  const handleSearchSubmit = () => {
    loadJobs(search, selectedDepartment, selectedType);
  };

  const handleDepartmentChange = (value: string) => {
    setSelectedDepartment(value);
    loadJobs(search, value, selectedType);
  };

  const handleTypeChange = (value: string) => {
    setSelectedType(value);
    loadJobs(search, selectedDepartment, value);
  };

  const handleCardClick = async (job: Job) => {
    showLoading(true);
    try {
      const detail = await jobService.getJobById(job.id);
      setSelectedJob(detail);

      const modalEl = document.getElementById("jobDetailModal");
      if (modalEl) {
        const bootstrap = await import("bootstrap/dist/js/bootstrap.bundle.min.js");
        const modal = new bootstrap.default.Modal(modalEl);
        modal.show();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load job details");
    } finally {
      showLoading(false);
    }
  };

  return (
    <div>
      <HeroSection
        searchValue={search}
        onSearchChange={setSearch}
        onSearchSubmit={handleSearchSubmit}
      />
      <div className="d-none d-sm-block">
        <JobFilters
          departments={departments}
          selectedDepartment={selectedDepartment}
          onDepartmentChange={handleDepartmentChange}
          selectedType={selectedType}
          onTypeChange={handleTypeChange}
          totalJobs={jobs.length}
        />
      </div>

      {error && (
        <div className="container my-3">
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        </div>
      )}

      <JobCardGrid jobs={jobs} onCardClick={handleCardClick} />
      <JobDetailModal job={selectedJob} />
    </div>
  );
}
