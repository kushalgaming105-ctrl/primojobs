import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import { JobField } from '@/types/job';
import { jobFieldsApi } from '@/lib/database';
import { supabase } from '@/lib/supabase';

export function FieldsManagement() {
  const [fields, setFields] = useState<JobField[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newFieldName, setNewFieldName] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    loadFields();
    testDatabaseConnection();
  }, []);

  const testDatabaseConnection = async () => {
    try {
      console.log('🔍 Testing database connection...');
      const { data, error } = await supabase.from('job_fields').select('count').limit(1);
      if (error) {
        console.error('❌ Database connection test failed:', error);
      } else {
        console.log('✅ Database connection successful');
      }
    } catch (err) {
      console.error('❌ Database connection error:', err);
    }
  };

  const loadFields = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await jobFieldsApi.getAll();
      setFields(data);
    } catch (err) {
      setError('Failed to load job fields');
      console.error('Error loading fields:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateField = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFieldName.trim()) return;

    try {
      setIsCreating(true);
      setError(null); // Clear previous errors
      
      const slug = newFieldName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      
      console.log('🚀 Creating field:', {
        name: newFieldName.trim(),
        slug,
        jobCount: 0
      });
      
      await jobFieldsApi.create({
        name: newFieldName.trim(),
        slug,
        jobCount: 0
      });
      
      console.log('✅ Field created successfully');
      setNewFieldName('');
      await loadFields();
    } catch (err: any) {
      const errorMessage = err?.message || 'Unknown error occurred';
      setError(`Failed to create field: ${errorMessage}`);
      console.error('❌ Error creating field:', err);
      
      // Log additional details for debugging
      if (err?.code) {
        console.error('Error code:', err.code);
      }
      if (err?.details) {
        console.error('Error details:', err.details);
      }
      if (err?.hint) {
        console.error('Error hint:', err.hint);
      }
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteField = async (fieldId: string) => {
    const field = fields.find(f => f.id === fieldId);
    if (!field) return;

    if (confirm(`Are you sure you want to delete "${field.name}"? This action cannot be undone.`)) {
      try {
        await jobFieldsApi.delete(fieldId);
        await loadFields();
      } catch (err) {
        setError('Failed to delete field');
        console.error('Error deleting field:', err);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-white" />
        <span className="ml-2 text-white">Loading fields...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in-up">
        <div>
          <h1 className="font-poppins text-2xl sm:text-3xl font-bold text-white animate-slide-right">Job Fields</h1>
          <p className="text-blue-100/80 mt-1 animate-fade-in text-sm sm:text-base" style={{animationDelay: '0.2s'}}>
            Manage job categories and fields ({fields.length} total)
          </p>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-400/30 rounded-xl p-4 text-red-100 animate-fade-in">
          {error}
        </div>
      )}

      {/* Create New Field */}
      <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-4 sm:p-6 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
        <h2 className="text-lg font-semibold text-white mb-4">Create New Field</h2>
        <form onSubmit={handleCreateField} className="flex gap-3">
          <Input
            type="text"
            placeholder="Enter field name (e.g., Software Engineering)"
            value={newFieldName}
            onChange={(e) => setNewFieldName(e.target.value)}
            className="flex-1 bg-white/10 border-white/30 text-white placeholder:text-white/50"
            disabled={isCreating}
          />
          <Button
            type="submit"
            disabled={!newFieldName.trim() || isCreating}
            className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border border-white/30"
          >
            {isCreating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
          </Button>
        </form>
      </div>

      {/* Fields List */}
      <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl shadow-2xl animate-fade-in-up" style={{animationDelay: '0.6s'}}>
        <div className="p-4 sm:p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Existing Fields</h2>
          
          {fields.length === 0 ? (
            <p className="text-blue-100/80 text-center py-8">
              No job fields created yet. Create your first field above.
            </p>
          ) : (
            <div className="grid gap-3">
              {fields.map((field, index) => (
                <div
                  key={field.id}
                  className="flex items-center justify-between p-4 bg-white/5 border border-white/20 rounded-lg animate-fade-in-up"
                  style={{animationDelay: `${0.8 + index * 0.1}s`}}
                >
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                      {field.name}
                    </Badge>
                    <span className="text-blue-100/70 text-sm">
                      {field.jobCount} job{field.jobCount !== 1 ? 's' : ''}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteField(field.id)}
                      className="text-red-300 hover:text-red-100 hover:bg-red-500/20 transition-all duration-300"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}