import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Briefcase, Building2, Eye, TrendingUp } from 'lucide-react';
import { Job, JobField } from '@/types/job';
import { jobsApi, jobFieldsApi } from '@/lib/database';

interface AnalyticsData {
  totalJobs: number;
  publishedJobs: number;
  draftJobs: number;
  featuredJobs: number;
  totalFields: number;
  jobsByField: { field: string; count: number }[];
  recentJobs: Job[];
}

export function Analytics() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [jobs, fields] = await Promise.all([
        jobsApi.getAll(true), // Include unpublished jobs
        jobFieldsApi.getAll()
      ]);

      // Calculate analytics
      const totalJobs = jobs.length;
      const publishedJobs = jobs.filter(job => job.status === 'published').length;
      const draftJobs = jobs.filter(job => job.status === 'draft').length;
      const featuredJobs = jobs.filter(job => job.featured).length;
      const totalFields = fields.length;

      // Jobs by field
      const fieldCounts = fields.map(field => ({
        field: field.name,
        count: jobs.filter(job => job.fieldId === field.id).length
      })).sort((a, b) => b.count - a.count);

      // Recent jobs (last 5)
      const recentJobs = jobs
        .sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime())
        .slice(0, 5);

      setAnalytics({
        totalJobs,
        publishedJobs,
        draftJobs,
        featuredJobs,
        totalFields,
        jobsByField: fieldCounts,
        recentJobs
      });
    } catch (err) {
      setError('Failed to load analytics data');
      console.error('Error loading analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-white" />
        <span className="ml-2 text-white">Loading analytics...</span>
      </div>
    );
  }

  if (error || !analytics) {
    return (
      <div className="text-center py-12">
        <p className="text-red-300 mb-4">{error || 'Failed to load analytics'}</p>
        <button
          onClick={loadAnalytics}
          className="text-blue-300 hover:text-blue-100 underline"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="animate-fade-in-up">
        <h1 className="font-poppins text-2xl sm:text-3xl font-bold text-white animate-slide-right">Analytics</h1>
        <p className="text-blue-100/80 mt-1 animate-fade-in text-sm sm:text-base" style={{animationDelay: '0.2s'}}>
          Overview of your job board performance
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
        <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <Briefcase className="h-6 w-6 text-blue-300" />
          </div>
          <div className="font-poppins text-2xl font-bold text-white">{analytics.totalJobs}</div>
          <div className="text-sm text-blue-100/80">Total Jobs</div>
        </Card>

        <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <Eye className="h-6 w-6 text-green-300" />
          </div>
          <div className="font-poppins text-2xl font-bold text-white">{analytics.publishedJobs}</div>
          <div className="text-sm text-blue-100/80">Published</div>
        </Card>

        <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <TrendingUp className="h-6 w-6 text-yellow-300" />
          </div>
          <div className="font-poppins text-2xl font-bold text-white">{analytics.featuredJobs}</div>
          <div className="text-sm text-blue-100/80">Featured</div>
        </Card>

        <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <Building2 className="h-6 w-6 text-purple-300" />
          </div>
          <div className="font-poppins text-2xl font-bold text-white">{analytics.totalFields}</div>
          <div className="text-sm text-blue-100/80">Job Fields</div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Jobs by Field */}
        <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-6 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
          <h2 className="text-lg font-semibold text-white mb-4">Jobs by Field</h2>
          <div className="space-y-3">
            {analytics.jobsByField.length === 0 ? (
              <p className="text-blue-100/80 text-sm">No job fields with jobs yet.</p>
            ) : (
              analytics.jobsByField.map((item, index) => (
                <div key={item.field} className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    {item.field}
                  </Badge>
                  <span className="text-white font-medium">{item.count}</span>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Recent Jobs */}
        <Card className="backdrop-blur-md bg-white/10 border border-white/20 p-6 animate-fade-in-up" style={{animationDelay: '0.8s'}}>
          <h2 className="text-lg font-semibold text-white mb-4">Recent Jobs</h2>
          <div className="space-y-3">
            {analytics.recentJobs.length === 0 ? (
              <p className="text-blue-100/80 text-sm">No jobs created yet.</p>
            ) : (
              analytics.recentJobs.map((job) => (
                <div key={job.id} className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-medium text-sm truncate">{job.title}</h3>
                    <p className="text-blue-100/80 text-xs truncate">{job.company}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Badge
                      variant={job.status === 'published' ? 'default' : 'outline'}
                      className={job.status === 'published' 
                        ? "bg-green-500/20 text-green-100 border-green-400/30 text-xs" 
                        : "bg-yellow-500/20 text-yellow-100 border-yellow-400/30 text-xs"
                      }
                    >
                      {job.status}
                    </Badge>
                    {job.featured && (
                      <Badge variant="secondary" className="bg-purple-500/20 text-purple-100 border-purple-400/30 text-xs">
                        Featured
                      </Badge>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}