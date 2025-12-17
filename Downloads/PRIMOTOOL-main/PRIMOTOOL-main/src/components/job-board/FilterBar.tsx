import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { X, Search } from 'lucide-react';
import { JobField, FilterState } from '@/types/job';

interface FilterBarProps {
  fields: JobField[];
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  companyFilter?: string;
  onCompanyFilterChange?: (company: string) => void;
}

export function FilterBar({ fields, filters, onFilterChange, companyFilter, onCompanyFilterChange }: FilterBarProps) {
  const toggleField = (fieldId: string) => {
    const newFields = filters.fields.includes(fieldId)
      ? filters.fields.filter(id => id !== fieldId)
      : [...filters.fields, fieldId];
    
    onFilterChange({ ...filters, fields: newFields });
  };

  const clearFilters = () => {
    onFilterChange({ fields: [], searchQuery: '' });
    if (onCompanyFilterChange) {
      onCompanyFilterChange('');
    }
  };

  const clearCompanyFilter = () => {
    if (onCompanyFilterChange) {
      onCompanyFilterChange('');
    }
  };

  const hasActiveFilters = filters.fields.length > 0 || filters.searchQuery.length > 0 || (companyFilter && companyFilter.length > 0);

  return (
    <div className="sticky top-14 sm:top-16 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Search Bar */}
        <div className="mb-4 sm:mb-6">
          <div className="relative max-w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search jobs..."
              value={filters.searchQuery}
              onChange={(e) => onFilterChange({ ...filters, searchQuery: e.target.value })}
              className="pl-10 text-sm sm:text-base"
            />
          </div>
        </div>

        {/* Field Filters */}
        <div className="space-y-3">
          <span className="text-xs sm:text-sm font-medium text-muted-foreground block">Filter by field:</span>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {fields.map((field) => (
              <Badge
                key={field.id}
                variant={filters.fields.includes(field.id) ? 'default' : 'outline'}
                className="cursor-pointer transition-all hover:scale-105 text-xs sm:text-sm px-2 py-1"
                onClick={() => toggleField(field.id)}
              >
                {field.name}
                {field.jobCount && (
                  <span className="ml-1 sm:ml-1.5 opacity-70">({field.jobCount})</span>
                )}
              </Badge>
            ))}
            
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 ml-1 sm:ml-2 px-2 py-1"
              >
                <X className="h-3 w-3" />
                <span className="hidden sm:inline">Clear all</span>
                <span className="sm:hidden">Clear</span>
              </button>
            )}
          </div>
        </div>

        {/* Active Filters Display */}
        {(filters.fields.length > 0 || (companyFilter && companyFilter.length > 0)) && (
          <div className="mt-3 sm:mt-4 space-y-2">
            <span className="text-xs sm:text-sm text-muted-foreground block">Active filters:</span>
            <div className="flex flex-wrap items-center gap-2">
              {/* Company Filter */}
              {companyFilter && companyFilter.length > 0 && (
                <Badge
                  variant="default"
                  className="gap-1 sm:gap-1.5 text-xs px-2 py-1 bg-primary/90"
                >
                  Company: {companyFilter}
                  <X
                    className="h-3 w-3 cursor-pointer hover:text-destructive"
                    onClick={clearCompanyFilter}
                  />
                </Badge>
              )}
              
              {/* Field Filters */}
              {filters.fields.map((fieldId) => {
                const field = fields.find(f => f.id === fieldId);
                return field ? (
                  <Badge
                    key={fieldId}
                    variant="secondary"
                    className="gap-1 sm:gap-1.5 text-xs px-2 py-1"
                  >
                    {field.name}
                    <X
                      className="h-3 w-3 cursor-pointer hover:text-destructive"
                      onClick={() => toggleField(fieldId)}
                    />
                  </Badge>
                ) : null;
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
