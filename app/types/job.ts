export interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  salaryMin: number | null;
  salaryMax: number | null;
  description: string;
  requirements: string;
  postedDate: string;
}
