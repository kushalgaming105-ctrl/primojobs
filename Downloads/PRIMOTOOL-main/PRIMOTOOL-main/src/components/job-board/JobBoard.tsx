import { useState, useRef, useEffect } from 'react';
import { Hero } from './Hero';
import { FilterBar } from './FilterBar';
import { JobGrid } from './JobGrid';
import { Job, JobField, FilterState } from '@/types/job';
import { jobsApi, jobFieldsApi } from '@/lib/database';

export function JobBoard() {
  const [filters, setFilters] = useState<FilterState>({
    fields: [],
    searchQuery: '',
  });
  const [companyFilter, setCompanyFilter] = useState<string>('');
  const [refreshTrigger, setRefreshTrigger] = useState<number>(0);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [jobFields, setJobFields] = useState<JobField[]>([]);
  const [loading, setLoading] = useState(true);
  const filterBarRef = useRef<HTMLDivElement>(null);

  // Load data from database
  useEffect(() => {
    loadData();
    
    // Set up periodic refresh every 30 seconds to catch newly added companies
    const interval = setInterval(() => {
      loadData();
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  // Load jobs when filters change
  useEffect(() => {
    loadJobs();
  }, [filters, companyFilter]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [jobsData, fieldsData] = await Promise.all([
        jobsApi.getAll(), // Only published jobs for public view
        jobFieldsApi.getAll()
      ]);
      setJobs(jobsData);
      setJobFields(fieldsData);
      // Trigger hero refresh when data loads
      setRefreshTrigger(prev => prev + 1);
    } catch (error) {
      console.error('Error loading data:', error);
      console.log('💡 Tip: Make sure you have set up the database schema in Supabase!');
      console.log('📖 See QUICK_SETUP.md for instructions');
      // Fallback to empty state - app still works
      setJobs([]);
      setJobFields([]);
    } finally {
      setLoading(false);
    }
  };

  const loadJobs = async () => {
    try {
      let jobsData = await jobsApi.search(filters.searchQuery, filters.fields);
      
      // Filter by company if company filter is set
      if (companyFilter) {
        jobsData = jobsData.filter(job => 
          job.company.toLowerCase().includes(companyFilter.toLowerCase())
        );
      }
      
      setJobs(jobsData);
    } catch (error) {
      console.error('Error searching jobs:', error);
    }
  };

  const handleBrowseClick = () => {
    filterBarRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCompanyClick = (company: string) => {
    setCompanyFilter(company);
    // Clear other filters when filtering by company
    setFilters({
      fields: [],
      searchQuery: '',
    });
    // Scroll to job grid
    filterBarRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <Hero 
        onBrowseClick={handleBrowseClick} 
        onCompanyClick={handleCompanyClick}
        refreshTrigger={refreshTrigger}
      />
      
      <div ref={filterBarRef} className="backdrop-blur-md bg-white/95 border-t border-white/20 animate-slide-down">
        <FilterBar
          fields={jobFields}
          filters={filters}
          onFilterChange={setFilters}
          companyFilter={companyFilter}
          onCompanyFilterChange={setCompanyFilter}
        />
      </div>

      <div className="backdrop-blur-md bg-white/90 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
        <JobGrid
          jobs={jobs}
          loading={loading}
        />
      </div>
    </div>
  );
}
