"use client";

interface JobFiltersProps {
  departments: string[];
  selectedDepartment: string;
  onDepartmentChange: (value: string) => void;
  selectedType: string;
  onTypeChange: (value: string) => void;
  totalJobs: number;
}

const employmentTypes = ["Full-time", "Part-time", "Contract"];

export default function JobFilters({
  departments,
  selectedDepartment,
  onDepartmentChange,
  selectedType,
  onTypeChange,
  totalJobs,
}: JobFiltersProps) {
  return (
    <div className="container my-3">
      <div className="row">
        <div className="col-12 col-md-5 col-lg-3 d-flex flex-column flex-md-row align-items-start align-items-md-center gap-0 gap-md-3 mb-2 mb-md-0">
          <label htmlFor="departmentFilter" className="form-label text-muted mb-0 text-nowrap">
            Department
          </label>
          <select
            id="departmentFilter"
            className="form-select w-100"
            value={selectedDepartment}
            onChange={(e) => onDepartmentChange(e.target.value)}
          >
            <option value="">All Departments</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <div className="col-12 col-md-4 col-lg-3 d-flex flex-column flex-md-row align-items-start align-items-md-center gap-0 gap-md-3 mb-2 mb-md-0">
          <label htmlFor="typeFilter" className="form-label text-muted mb-0 text-nowrap">
            Type
          </label>
          <select
            id="typeFilter"
            className="form-select w-100"
            value={selectedType}
            onChange={(e) => onTypeChange(e.target.value)}
          >
            <option value="">All Types</option>
            {employmentTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="col-12 col-md-3 col-lg-6 d-flex align-items-center justify-content-end">
          <span className="text-muted">
            Showing {totalJobs} jobs
          </span>
        </div>
      </div>
    </div>
  );
}
