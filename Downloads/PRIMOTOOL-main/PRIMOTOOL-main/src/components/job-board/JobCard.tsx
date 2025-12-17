import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { MapPin, Calendar, ExternalLink } from 'lucide-react';
import { Job } from '@/types/job';
import { formatDistanceToNow } from 'date-fns';

interface JobCardProps {
  job: Job;
  featured?: boolean;
}

export function JobCard({ job, featured }: JobCardProps) {
  const timeAgo = formatDistanceToNow(job.postedDate, { addSuffix: true });

  const handleApplyClick = () => {
    if (job.applicationUrl) {
      window.open(job.applicationUrl, '_blank');
    }
  };

  return (
    <Card
      className={`
        group transition-all duration-300 hover:shadow-lg hover:-translate-y-1
        ${featured ? 'border-2 border-primary/20 bg-accent/5' : ''}
        p-4 sm:p-6 flex flex-col overflow-hidden
      `}
    >
      {featured && (
        <Badge variant="default" className="w-fit mb-3 text-xs">
          Featured
        </Badge>
      )}
      
      {/* Job header section */}
      <div className="flex-1">
        <div className="mb-2">
          <h3 className="font-poppins text-lg sm:text-xl lg:text-2xl font-semibold group-hover:text-primary transition-colors">
            {job.title}
          </h3>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
          {job.companyImage ? (
            <img
              src={job.companyImage}
              alt={`${job.company} logo`}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg object-cover border border-border/50 shadow-sm animate-fade-in-up flex-shrink-0"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          ) : (
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center border border-border/50 flex-shrink-0">
              <span className="text-xs sm:text-sm font-semibold text-primary">
                {job.company.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
          <p className="text-sm sm:text-base lg:text-lg text-muted-foreground truncate">
            {job.company}
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge variant="secondary" className="font-normal animate-pulse-subtle">
            {job.fieldName}
          </Badge>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground pt-3 sm:pt-4 border-t border-border">
        <div className="flex items-center gap-1.5">
          <MapPin className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
          <span className="truncate">{job.location}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Calendar className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
          <span>{timeAgo}</span>
        </div>
      </div>

      {/* Always visible content section */}
      <div className="mt-4 sm:mt-6">
        <Separator className="mb-4 sm:mb-6" />
        
        <div className="space-y-4 sm:space-y-6">
          {/* Role Overview */}
          <section>
            <h4 className="font-poppins text-lg sm:text-xl font-semibold mb-2 sm:mb-3">Role Overview</h4>
            <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
              {job.description}
            </p>
          </section>

          {/* Application Button */}
          {job.applicationUrl && (
            <div>
              <Button
                size="lg"
                className="w-full group text-sm sm:text-base py-2 sm:py-3"
                onClick={handleApplyClick}
              >
                FOR HELP FOLLOW
                <ExternalLink className="ml-2 h-3 w-3 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
