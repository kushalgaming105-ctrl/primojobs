export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      job_fields: {
        Row: {
          id: string
          name: string
          slug: string
          job_count: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          job_count?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          job_count?: number | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      jobs: {
        Row: {
          id: string
          title: string
          company: string
          company_image: string | null
          field_id: string | null
          location: string
          description: string
          requirements: string[]
          benefits: string[]
          status: 'draft' | 'published'
          featured: boolean | null
          application_url: string | null
          created_at: string
          updated_at: string
          posted_date: string
        }
        Insert: {
          id?: string
          title: string
          company: string
          company_image?: string | null
          field_id?: string | null
          location: string
          description: string
          requirements?: string[]
          benefits?: string[]
          status?: 'draft' | 'published'
          featured?: boolean | null
          application_url?: string | null
          created_at?: string
          updated_at?: string
          posted_date?: string
        }
        Update: {
          id?: string
          title?: string
          company?: string
          company_image?: string | null
          field_id?: string | null
          location?: string
          description?: string
          requirements?: string[]
          benefits?: string[]
          status?: 'draft' | 'published'
          featured?: boolean | null
          application_url?: string | null
          created_at?: string
          updated_at?: string
          posted_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "jobs_field_id_fkey"
            columns: ["field_id"]
            referencedRelation: "job_fields"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}