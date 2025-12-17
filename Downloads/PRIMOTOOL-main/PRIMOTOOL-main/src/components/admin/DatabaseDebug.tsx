import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { jobsApi } from '@/lib/database';
import { Job } from '@/types/job';

export function DatabaseDebug() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [showDebug, setShowDebug] = useState(false);

  const loadJobs = async () => {
    try {
      setLoading(true);
      const data = await jobsApi.getAll(true);
      setJobs(data);
    } catch (error) {
      console.error('Debug: Error loading jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (showDebug) {
      loadJobs();
    }
  }, [showDebug]);

  if (!showDebug) {
    return (
      <Button 
        variant="outline" 
        size="sm" 
        onClick={() => setShowDebug(true)}
        className="mb-4"
      >
        🔍 Debug Database
      </Button>
    );
  }

  return (
    <div className="mb-6 p-4 bg-muted/50 rounded-lg border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Database Debug Info</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={loadJobs} disabled={loading}>
            {loading ? 'Loading...' : 'Refresh'}
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShowDebug(false)}>
            Hide
          </Button>
        </div>
      </div>
      
      <div className="space-y-2 text-sm">
        <p><strong>Total Jobs:</strong> {jobs.length}</p>
        <p><strong>Published:</strong> {jobs.filter(j => j.status === 'published').length}</p>
        <p><strong>Featured:</strong> {jobs.filter(j => j.featured).length}</p>
        <p><strong>With Company Images:</strong> {jobs.filter(j => j.companyImage).length}</p>
      </div>

      {jobs.length > 0 && (
        <details className="mt-4">
          <summary className="cursor-pointer font-medium">View All Job Data</summary>
          <pre className="mt-2 p-2 bg-background rounded text-xs overflow-auto max-h-60">
            {JSON.stringify(jobs.map(job => ({
              id: job.id,
              title: job.title,
              company: job.company,
              companyImage: job.companyImage,
              featured: job.featured,
              status: job.status,
              fieldName: job.fieldName,
              location: job.location,
              requirementsCount: job.requirements.length,
              benefitsCount: job.benefits.length,
              applicationUrl: job.applicationUrl
            })), null, 2)}
          </pre>
        </details>
      )}
    </div>
  );
}