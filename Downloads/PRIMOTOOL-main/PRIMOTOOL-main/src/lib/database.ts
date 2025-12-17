import { supabase, handleSupabaseError } from './supabase';
import { Job, JobField } from '@/types/job';
import { Database } from '@/types/supabase';

type JobRow = Database['public']['Tables']['jobs']['Row'];
type JobFieldRow = Database['public']['Tables']['job_fields']['Row'];
type JobInsert = Database['public']['Tables']['jobs']['Insert'];
type JobUpdate = Database['public']['Tables']['jobs']['Update'];

// Transform database row to Job type
function transformJobRow(row: JobRow, fieldName?: string): Job {
  return {
    id: row.id,
    title: row.title,
    company: row.company,
    companyImage: row.company_image || undefined,
    fieldId: row.field_id || '',
    fieldName: fieldName || '',
    location: row.location,
    postedDate: new Date(row.posted_date),
    description: row.description,
    requirements: row.requirements,
    benefits: row.benefits,
    status: row.status,
    featured: row.featured || false,
    applicationUrl: row.application_url || undefined,
  };
}

// Transform database row to JobField type
function transformJobFieldRow(row: JobFieldRow): JobField {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    jobCount: row.job_count || 0,
  };
}

// Job Fields API
export const jobFieldsApi = {
  async getAll(): Promise<JobField[]> {
    try {
      const { data, error } = await supabase
        .from('job_fields')
        .select('*')
        .order('name');

      if (error) throw error;
      return data.map(transformJobFieldRow);
    } catch (error) {
      console.error('❌ Database error:', error);
      handleSupabaseError(error);
      throw error;
    }
  },

  async create(field: Omit<JobField, 'id'>): Promise<JobField> {
    try {
      const { data, error } = await supabase
        .from('job_fields')
        .insert({
          name: field.name,
          slug: field.slug,
          job_count: field.jobCount || 0,
        })
        .select()
        .single();

      if (error) throw error;
      return transformJobFieldRow(data);
    } catch (error) {
      console.error('❌ Database error:', error);
      handleSupabaseError(error);
      throw error;
    }
  },

  async update(id: string, field: Partial<JobField>): Promise<JobField> {
    try {
      const { data, error } = await supabase
        .from('job_fields')
        .update({
          name: field.name,
          slug: field.slug,
          job_count: field.jobCount,
        })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return transformJobFieldRow(data);
    } catch (error) {
      console.error('❌ Database error:', error);
      handleSupabaseError(error);
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('job_fields')
        .delete()
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      console.error('❌ Database error:', error);
      handleSupabaseError(error);
      throw error;
    }
  },
};

// Jobs API
export const jobsApi = {
  async getAll(includeUnpublished = false): Promise<Job[]> {
    try {
      let query = supabase
        .from('jobs')
        .select(`
          *,
          job_fields (
            name
          )
        `)
        .order('posted_date', { ascending: false });

      if (!includeUnpublished) {
        query = query.eq('status', 'published');
      }

      const { data, error } = await query;

      if (error) throw error;
      
      return data.map(row => 
        transformJobRow(row, row.job_fields?.name || '')
      );
    } catch (error) {
      console.error('❌ Database error:', error);
      handleSupabaseError(error);
      throw error;
    }
  },

  async getById(id: string): Promise<Job | null> {
    try {
      const { data, error } = await supabase
        .from('jobs')
        .select(`
          *,
          job_fields (
            name
          )
        `)
        .eq('id', id)
        .single();

      if (error) throw error;
      return transformJobRow(data, data.job_fields?.name || '');
    } catch (error) {
      console.error('❌ Database error:', error);
      handleSupabaseError(error);
      return null;
    }
  },

  async create(job: Omit<Job, 'id'>): Promise<Job> {
    try {
      const jobInsert: JobInsert = {
        title: job.title,
        company: job.company,
        company_image: job.companyImage || null,
        field_id: job.fieldId || null,
        location: job.location,
        description: job.description,
        requirements: job.requirements,
        benefits: job.benefits,
        status: job.status,
        featured: job.featured || false,
        application_url: job.applicationUrl || null,
        posted_date: job.postedDate.toISOString(),
      };

      console.log('➕ Creating new job:', jobInsert);

      const { data, error } = await supabase
        .from('jobs')
        .insert(jobInsert)
        .select(`
          *,
          job_fields (
            name
          )
        `)
        .single();

      if (error) {
        console.error('❌ Create error:', error);
        throw error;
      }

      console.log('✅ Job created successfully:', data);
      return transformJobRow(data, data.job_fields?.name || '');
    } catch (error) {
      console.error('❌ Database error:', error);
      handleSupabaseError(error);
      throw error;
    }
  },

  async update(id: string, job: Partial<Job>): Promise<Job> {
    try {
      const jobUpdate: JobUpdate = {
        title: job.title,
        company: job.company,
        company_image: job.companyImage || null,
        field_id: job.fieldId || null,
        location: job.location,
        description: job.description,
        requirements: job.requirements,
        benefits: job.benefits,
        status: job.status,
        featured: job.featured,
        application_url: job.applicationUrl || null,
      };

      console.log('🔄 Updating job with ID:', id);
      console.log('📝 Update data:', jobUpdate);

      const { data, error } = await supabase
        .from('jobs')
        .update(jobUpdate)
        .eq('id', id)
        .select(`
          *,
          job_fields (
            name
          )
        `)
        .single();

      if (error) {
        console.error('❌ Update error:', error);
        throw error;
      }

      console.log('✅ Job updated successfully:', data);
      return transformJobRow(data, data.job_fields?.name || '');
    } catch (error) {
      console.error('❌ Database error:', error);
      handleSupabaseError(error);
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      console.log('🗑️ Deleting job with ID:', id);
      
      const { error } = await supabase
        .from('jobs')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('❌ Delete error:', error);
        throw error;
      }
      
      console.log('✅ Job deleted successfully from Supabase');
    } catch (error) {
      console.error('❌ Database error:', error);
      handleSupabaseError(error);
      throw error;
    }
  },

  async search(query: string, fieldIds: string[] = []): Promise<Job[]> {
    try {
      let dbQuery = supabase
        .from('jobs')
        .select(`
          *,
          job_fields (
            name
          )
        `)
        .eq('status', 'published')
        .order('posted_date', { ascending: false });

      // Add text search
      if (query) {
        dbQuery = dbQuery.or(`title.ilike.%${query}%,company.ilike.%${query}%,location.ilike.%${query}%`);
      }

      // Add field filter
      if (fieldIds.length > 0) {
        dbQuery = dbQuery.in('field_id', fieldIds);
      }

      const { data, error } = await dbQuery;

      if (error) throw error;
      
      return data.map(row => 
        transformJobRow(row, row.job_fields?.name || '')
      );
    } catch (error) {
      console.error('❌ Database error:', error);
      handleSupabaseError(error);
      throw error;
    }
  },
};