import { Job } from '@/types/job';
import { JobCard } from './JobCard';
import { Loader2 } from 'lucide-react';

interface JobGridProps {
  jobs: Job[];
  loading?: boolean;
}

export function JobGrid({ jobs, loading = false }: JobGridProps) {
  if (loading) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="flex items-center justify-center">
          <Loader2 className="h-6 w-6 sm:h-8 sm:w-8 animate-spin text-primary" />
          <span className="ml-2 text-muted-foreground text-sm sm:text-base">Loading opportunities...</span>
        </div>
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="text-center max-w-md mx-auto">
          <div className="mb-4 sm:mb-6">
            <div className="w-16 h-16 sm:w-24 sm:h-24 mx-auto bg-muted rounded-full flex items-center justify-center">
              <svg
                className="w-8 h-8 sm:w-12 sm:h-12 text-muted-foreground"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
          <h3 className="font-poppins text-xl sm:text-2xl font-semibold mb-2 sm:mb-3">No jobs found</h3>
          <p className="text-muted-foreground leading-relaxed text-sm sm:text-base px-4">
            We couldn't find any opportunities matching your filters. Try broadening your search criteria.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Mobile-First Responsive Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 auto-rows-auto">
        {jobs.map((job, index) => {
          // Create asymmetric layout by varying sizes
          const isFeatured = job.featured;
          const isLarge = isFeatured || index % 7 === 0;
          const isMedium = index % 5 === 0 && !isLarge;
          
          return (
            <div
              key={job.id}
              className={`
                ${isLarge ? 'sm:col-span-2 lg:row-span-2' : ''}
                ${isMedium ? 'sm:col-span-2' : ''}
                transition-all duration-300 ease-in-out
              `}
            >
              <JobCard
                job={job}
                featured={isFeatured}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
