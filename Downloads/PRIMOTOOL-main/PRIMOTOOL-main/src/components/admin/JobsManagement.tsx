import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import { Job } from '@/types/job';
import { jobsApi } from '@/lib/database';
import { format } from 'date-fns';
import { JobFormDialog } from './JobFormDialog';
import { DatabaseDebug } from './DatabaseDebug';
import { DatabaseStatus } from './DatabaseStatus';

export function JobsManagement() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load jobs from database
  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('🔄 Loading jobs from database...');
      const data = await jobsApi.getAll(true); // Include unpublished jobs for admin
      console.log('✅ Loaded jobs:', data.length);
      setJobs(data);
    } catch (err) {
      setError('Database connection failed - please set up Supabase database');
      console.error('❌ Error loading jobs:', err);
      console.log('💡 Make sure to run the SQL schema in your Supabase dashboard');
      console.log('📖 See QUICK_SETUP.md for step-by-step instructions');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateJob = () => {
    setSelectedJob(null);
    setIsFormOpen(true);
  };

  const handleEditJob = (job: Job) => {
    setSelectedJob(job);
    setIsFormOpen(true);
  };

  const handleDeleteJob = async (jobId: string) => {
    const jobToDelete = jobs.find(j => j.id === jobId);
    const jobTitle = jobToDelete?.title || 'Unknown Job';
    
    if (confirm(`Are you sure you want to delete "${jobTitle}"? This action cannot be undone.`)) {
      try {
        console.log('🗑️ Admin deleting job:', { id: jobId, title: jobTitle });
        await jobsApi.delete(jobId);
        console.log('✅ Job deleted successfully, reloading list...');
        await loadJobs(); // Reload jobs after deletion
        console.log('🔄 Jobs list refreshed after deletion');
      } catch (err) {
        setError(`Failed to delete job "${jobTitle}" - check console for details`);
        console.error('❌ Error deleting job:', err);
      }
    }
  };

  const handleSaveJob = async (job: Job): Promise<void> => {
    try {
      console.log('🚀 Admin saving job:', {
        operation: selectedJob ? 'UPDATE' : 'CREATE',
        jobId: selectedJob?.id,
        title: job.title,
        company: job.company,
        companyImage: job.companyImage,
        featured: job.featured,
        status: job.status,
        allFields: Object.keys(job).length
      });

      if (selectedJob && selectedJob.id && selectedJob.id.trim() !== '') {
        // Update existing job - only if we have a valid ID
        console.log('📝 Updating job with ID:', selectedJob.id);
        await jobsApi.update(selectedJob.id, job);
        console.log('✅ Job updated successfully');
      } else {
        // Create new job - if no selectedJob or invalid ID
        console.log('➕ Creating new job (no valid existing ID)');
        const { id, ...jobWithoutId } = job; // Remove ID for creation
        const newJob = await jobsApi.create(jobWithoutId);
        console.log('✅ Job created successfully with ID:', newJob.id);
      }
      
      await loadJobs(); // Reload jobs after save
      setSelectedJob(null); // Clear selection
      setIsFormOpen(false); // Close dialog on success
      setError(null); // Clear any previous errors
      console.log('🔄 Jobs list refreshed');
    } catch (err: any) {
      const errorMessage = err?.message || 'Unknown error occurred';
      setError(`Failed to save job: ${errorMessage}`);
      console.error('❌ Error saving job:', err);
      
      // Don't close the dialog on error so user can retry
      throw err;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-white" />
        <span className="ml-2 text-white">Loading jobs...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in-up">
          <div>
            <h1 className="font-poppins text-2xl sm:text-3xl font-bold text-white animate-slide-right">Job Management</h1>
            <p className="text-red-300 mt-1 animate-fade-in text-sm sm:text-base" style={{animationDelay: '0.2s'}}>
              {error}
            </p>
          </div>
          <Button 
            onClick={loadJobs}
            className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border border-white/30 hover:border-white/50 transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
          >
            Retry
          </Button>
        </div>
        
        <div className="backdrop-blur-md bg-red-500/10 border border-red-400/30 rounded-xl p-4 sm:p-6 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
          <h2 className="font-poppins text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4">🔧 Database Setup Required</h2>
          <div className="text-red-100 space-y-3 text-sm sm:text-base">
            <p>Your Supabase database needs to be set up. Follow these steps:</p>
            <ol className="list-decimal list-inside space-y-2 ml-2 sm:ml-4">
              <li>Go to <a href="https://welinczhupspzssxhhow.supabase.co" target="_blank" className="text-blue-300 hover:text-blue-200 underline break-all">your Supabase dashboard</a></li>
              <li>Click "SQL Editor" in the left sidebar</li>
              <li>Copy contents of <code className="bg-black/20 px-1 sm:px-2 py-1 rounded text-xs sm:text-sm">database/simple-schema.sql</code> and run it</li>
              <li>Copy contents of <code className="bg-black/20 px-1 sm:px-2 py-1 rounded text-xs sm:text-sm">database/fix-rls.sql</code> and run it</li>
              <li>Refresh this page</li>
            </ol>
            <p className="text-xs sm:text-sm mt-4">
              💡 <strong>Test in console:</strong> Press F12 and run <code className="bg-black/20 px-1 sm:px-2 py-1 rounded">quickDatabaseTest()</code>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DatabaseStatus />
      <DatabaseDebug />
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in-up">
        <div>
          <h1 className="font-poppins text-2xl sm:text-3xl font-bold text-white animate-slide-right">Job Management</h1>
          <p className="text-blue-100/80 mt-1 animate-fade-in text-sm sm:text-base" style={{animationDelay: '0.2s'}}>
            Manage and publish job opportunities ({jobs.length} total)
          </p>
        </div>
        <Button 
          onClick={handleCreateJob}
          className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border border-white/30 hover:border-white/50 transition-all duration-300 transform hover:scale-105 hover:rotate-1 animate-bounce-in w-full sm:w-auto"
        >
          <Plus className="h-4 w-4 mr-2 animate-spin-slow" />
          Create Job
        </Button>
      </div>

      <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl shadow-2xl animate-fade-in-up" style={{animationDelay: '0.4s'}}>
        {/* Desktop Table View */}
        <div className="hidden lg:block overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-white/20">
                <TableHead className="text-blue-100 font-semibold">Title</TableHead>
                <TableHead className="text-blue-100 font-semibold">Company</TableHead>
                <TableHead className="text-blue-100 font-semibold">Field</TableHead>
                <TableHead className="text-blue-100 font-semibold">Status</TableHead>
                <TableHead className="text-blue-100 font-semibold">Posted Date</TableHead>
                <TableHead className="text-right text-blue-100 font-semibold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobs.map((job, index) => (
                <TableRow 
                  key={job.id} 
                  className="border-white/10 hover:bg-white/5 transition-all duration-300 animate-fade-in-up"
                  style={{animationDelay: `${0.6 + index * 0.1}s`}}
                >
                  <TableCell className="font-medium text-white">{job.title}</TableCell>
                  <TableCell className="text-blue-100/90">
                    <div className="flex items-center gap-3">
                      {job.companyImage ? (
                        <img
                          src={job.companyImage}
                          alt={`${job.company} logo`}
                          className="w-8 h-8 rounded-md object-cover border border-white/20 animate-pulse-subtle"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-md bg-white/10 flex items-center justify-center border border-white/20">
                          <span className="text-xs font-semibold text-white">
                            {job.company.charAt(0).toUpperCase()}
                          </span>
                        </div>
                      )}
                      <span>{job.company}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="secondary" 
                      className="bg-white/20 text-white border-white/30 animate-pulse-subtle"
                    >
                      {job.fieldName}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={job.status === 'published' ? 'default' : 'outline'}
                      className={job.status === 'published' 
                        ? "bg-green-500/20 text-green-100 border-green-400/30 animate-pulse-subtle" 
                        : "bg-yellow-500/20 text-yellow-100 border-yellow-400/30"
                      }
                    >
                      {job.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-blue-100/90">{format(job.postedDate, 'MMM d, yyyy')}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditJob(job)}
                        className="text-blue-100 hover:text-white hover:bg-white/10 transition-all duration-300 transform hover:scale-110"
                      >
                        <Pencil className="h-4 w-4 hover:rotate-12 transition-transform duration-300" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteJob(job.id)}
                        className="text-red-300 hover:text-red-100 hover:bg-red-500/20 transition-all duration-300 transform hover:scale-110"
                      >
                        <Trash2 className="h-4 w-4 hover:rotate-12 transition-transform duration-300" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Mobile Card View */}
        <div className="lg:hidden space-y-4 p-4">
          {jobs.map((job, index) => (
            <div 
              key={job.id}
              className="bg-white/5 border border-white/20 rounded-lg p-4 animate-fade-in-up"
              style={{animationDelay: `${0.6 + index * 0.1}s`}}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-white text-sm truncate">{job.title}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    {job.companyImage ? (
                      <img
                        src={job.companyImage}
                        alt={`${job.company} logo`}
                        className="w-6 h-6 rounded object-cover border border-white/20"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="w-6 h-6 rounded bg-white/10 flex items-center justify-center border border-white/20">
                        <span className="text-xs font-semibold text-white">
                          {job.company.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <span className="text-blue-100/90 text-sm truncate">{job.company}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEditJob(job)}
                    className="text-blue-100 hover:text-white hover:bg-white/10 transition-all duration-300 p-2"
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteJob(job.id)}
                    className="text-red-300 hover:text-red-100 hover:bg-red-500/20 transition-all duration-300 p-2"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge 
                  variant="secondary" 
                  className="bg-white/20 text-white border-white/30 text-xs"
                >
                  {job.fieldName}
                </Badge>
                <Badge
                  variant={job.status === 'published' ? 'default' : 'outline'}
                  className={job.status === 'published' 
                    ? "bg-green-500/20 text-green-100 border-green-400/30 text-xs" 
                    : "bg-yellow-500/20 text-yellow-100 border-yellow-400/30 text-xs"
                  }
                >
                  {job.status}
                </Badge>
              </div>
              
              <p className="text-blue-100/70 text-xs">
                Posted: {format(job.postedDate, 'MMM d, yyyy')}
              </p>
            </div>
          ))}
        </div>
      </div>

      <JobFormDialog
        job={selectedJob}
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={handleSaveJob}
      />
    </div>
  );
}
