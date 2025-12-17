import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Job, JobField } from '@/types/job';
import { jobFieldsApi } from '@/lib/database';

interface JobFormDialogProps {
  job: Job | null;
  open: boolean;
  onClose: () => void;
  onSave: (job: Job) => Promise<void>;
}

export function JobFormDialog({ job, open, onClose, onSave }: JobFormDialogProps) {
  const [formData, setFormData] = useState<Partial<Job>>({
    title: '',
    company: '',
    companyImage: '',
    fieldId: '',
    fieldName: '',
    location: '',
    description: '',
    requirements: ['No specific requirements'],
    benefits: ['Competitive package'],
    status: 'draft',
    applicationUrl: '',
    featured: false,
  });


  const [jobFields, setJobFields] = useState<JobField[]>([]);
  const [loadingFields, setLoadingFields] = useState(true);
  const [saving, setSaving] = useState(false);

  // Load job fields from database
  useEffect(() => {
    loadJobFields();
  }, []);

  const loadJobFields = async () => {
    try {
      setLoadingFields(true);
      const fields = await jobFieldsApi.getAll();
      setJobFields(fields);
    } catch (error) {
      console.error('Error loading job fields:', error);
      setJobFields([]);
    } finally {
      setLoadingFields(false);
    }
  };

  useEffect(() => {
    if (job) {
      setFormData(job);
    } else {
      setFormData({
        title: '',
        company: '',
        companyImage: '',
        fieldId: '',
        fieldName: '',
        location: '',
        description: '',
        requirements: ['No specific requirements'],
        benefits: ['Competitive package'],
        status: 'draft',
        applicationUrl: '',
        featured: false,
      });
    }
  }, [job, open]);

  const handleFieldChange = (fieldId: string) => {
    const field = jobFields.find(f => f.id === fieldId);
    setFormData({
      ...formData,
      fieldId,
      fieldName: field?.name || '',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (saving) return; // Prevent double submission
    
    // Validate required fields
    if (!formData.title?.trim()) {
      alert('Job title is required');
      return;
    }
    if (!formData.company?.trim()) {
      alert('Company name is required');
      return;
    }
    if (!formData.fieldId?.trim()) {
      alert('Please select a job field');
      return;
    }
    if (!formData.location?.trim()) {
      alert('Location is required');
      return;
    }
    if (!formData.description?.trim()) {
      alert('Job description is required');
      return;
    }
    
    setSaving(true);
    
    try {
      // Use default values for requirements and benefits
      const requirements = ['No specific requirements'];
      const benefits = ['Competitive package'];

      // Ensure ALL fields are included in the save
      const jobData: Job = {
        id: (job?.id && job.id.trim() !== '') ? job.id : '', // Only use valid IDs
        title: formData.title.trim(),
        company: formData.company.trim(),
        companyImage: formData.companyImage?.trim() || undefined,
        fieldId: formData.fieldId,
        fieldName: formData.fieldName || '',
        location: formData.location.trim(),
        description: formData.description.trim(),
        requirements,
        benefits,
        status: formData.status || 'draft',
        featured: formData.featured || false,
        applicationUrl: formData.applicationUrl?.trim() || undefined,
        postedDate: job?.postedDate || new Date(),
      };

      console.log('💾 Saving job with ALL fields:', {
        ...jobData,
        companyImageIncluded: !!jobData.companyImage,
        featuredStatus: jobData.featured,
        allFieldsCount: Object.keys(jobData).length
      });
      
      await onSave(jobData);
      // Dialog will be closed by parent component after successful save
    } catch (error) {
      console.error('Error saving job:', error);
      alert('Failed to save job. Please check the console for details.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(open) => !saving && !open && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto mx-4 sm:mx-auto">
        <DialogHeader>
          <DialogTitle className="font-poppins text-2xl">
            {job ? 'Edit Job' : 'Create New Job'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Job Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="company">Company *</Label>
              <Input
                id="company"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="companyImage">Company Logo URL</Label>
            <Input
              id="companyImage"
              type="url"
              value={formData.companyImage || ''}
              onChange={(e) => setFormData({ ...formData, companyImage: e.target.value })}
              placeholder="https://example.com/logo.png"
            />
            <p className="text-sm text-muted-foreground">
              Enter a URL to the company logo image. This will be displayed on the job card and saved to the database.
            </p>
            {formData.companyImage && formData.companyImage.trim() && (
              <div className="mt-2 p-3 bg-muted/50 rounded-lg">
                <p className="text-sm font-medium mb-2">Preview:</p>
                <div className="flex items-center gap-3">
                  <img
                    src={formData.companyImage}
                    alt="Company logo preview"
                    className="w-12 h-12 rounded-lg object-cover border border-border shadow-sm"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const errorMsg = e.currentTarget.nextElementSibling as HTMLElement;
                      if (errorMsg) errorMsg.style.display = 'block';
                    }}
                  />
                  <div className="hidden text-sm text-red-500">
                    ❌ Image failed to load. Please check the URL.
                  </div>
                  <div className="text-sm text-green-600">
                    ✅ Image loaded successfully
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="field">Field *</Label>
              <Select value={formData.fieldId} onValueChange={handleFieldChange} disabled={loadingFields}>
                <SelectTrigger>
                  <SelectValue placeholder={loadingFields ? "Loading fields..." : "Select a field"} />
                </SelectTrigger>
                <SelectContent>
                  {jobFields.map((field) => (
                    <SelectItem key={field.id} value={field.id}>
                      {field.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              required
            />
          </div>



          <div className="space-y-2">
            <Label htmlFor="applicationUrl">Application URL</Label>
            <Input
              id="applicationUrl"
              type="url"
              value={formData.applicationUrl || ''}
              onChange={(e) => setFormData({ ...formData, applicationUrl: e.target.value })}
              placeholder="https://example.com/apply"
            />
            <p className="text-sm text-muted-foreground">
              URL where candidates can apply for this position
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="status">Status *</Label>
              <Select
                value={formData.status}
                onValueChange={(value: 'draft' | 'published') =>
                  setFormData({ ...formData, status: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2 pt-6">
                <Checkbox
                  id="featured"
                  checked={formData.featured || false}
                  onCheckedChange={(checked) => setFormData({ ...formData, featured: !!checked })}
                />
                <Label htmlFor="featured" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Featured Job
                </Label>
              </div>
              <p className="text-sm text-muted-foreground">
                Featured jobs are highlighted and appear first in listings
              </p>
            </div>
          </div>

          <DialogFooter className="flex flex-col sm:flex-row gap-2 sm:gap-0">
            <Button type="button" variant="outline" onClick={onClose} disabled={saving} className="w-full sm:w-auto">
              Cancel
            </Button>
            <Button type="submit" disabled={saving || loadingFields} className="w-full sm:w-auto">
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Saving...
                </>
              ) : (
                job ? 'Update Job' : 'Create Job'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
