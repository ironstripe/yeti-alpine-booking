export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      action_tasks: {
        Row: {
          completed_at: string | null
          completed_by: string | null
          created_at: string
          created_by: string | null
          description: string | null
          due_date: string | null
          id: string
          priority: string | null
          related_ticket_id: string | null
          related_ticket_item_id: string | null
          status: string
          task_type: string
          title: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          priority?: string | null
          related_ticket_id?: string | null
          related_ticket_item_id?: string | null
          status?: string
          task_type: string
          title: string
        }
        Update: {
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          priority?: string | null
          related_ticket_id?: string | null
          related_ticket_item_id?: string | null
          status?: string
          task_type?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "action_tasks_related_ticket_id_fkey"
            columns: ["related_ticket_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "action_tasks_related_ticket_id_fkey"
            columns: ["related_ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "action_tasks_related_ticket_item_id_fkey"
            columns: ["related_ticket_item_id"]
            isOneToOne: false
            referencedRelation: "ticket_items"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_configuration: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      ai_knowledge_documents: {
        Row: {
          created_at: string
          created_by: string | null
          file_name: string
          file_size: number | null
          file_type: string
          id: string
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          file_name: string
          file_size?: number | null
          file_type: string
          id?: string
          storage_path: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          file_name?: string
          file_size?: number | null
          file_type?: string
          id?: string
          storage_path?: string
        }
        Relationships: []
      }
      b07a_office_submissions: {
        Row: {
          created_at: string
          created_by: string
          payload_digest: string
          result: NonNullable<Json>
          submission_key: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          payload_digest: string
          result: NonNullable<Json>
          submission_key: string
          ticket_id: string
        }
        Update: {
          created_at?: string
          created_by?: string
          payload_digest?: string
          result?: NonNullable<Json>
          submission_key?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "b07a_office_submissions_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: true
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "b07a_office_submissions_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: true
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      bc_2627_course_period_sources: {
        Row: {
          course_id: string
          eligible_variants: NonNullable<Json>
          imported_at: string
          source_key: string
          source_sha256: string
          tariff_source_ids: string[]
          teaching_dates: string[]
          training_group_id: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          eligible_variants: NonNullable<Json>
          imported_at?: string
          source_key: string
          source_sha256: string
          tariff_source_ids: string[]
          teaching_dates: string[]
          training_group_id: string
        }
        Update: {
          course_id?: string
          eligible_variants?: NonNullable<Json>
          imported_at?: string
          source_key?: string
          source_sha256?: string
          tariff_source_ids?: string[]
          teaching_dates?: string[]
          training_group_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bc_2627_course_period_sources_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "group_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bc_2627_course_period_sources_training_group_id_fkey"
            columns: ["training_group_id"]
            isOneToOne: false
            referencedRelation: "training_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      bc_2627_course_product_variants: {
        Row: {
          course_id: string
          eligible_day_counts: number[]
          product_id: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          eligible_day_counts: number[]
          product_id: string
        }
        Update: {
          course_id?: string
          eligible_day_counts?: number[]
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bc_2627_course_product_variants_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "group_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bc_2627_course_product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      bc_2627_staff_group_submissions: {
        Row: {
          created_at: string
          created_by: string | null
          submission_key: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          submission_key: string
          ticket_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          submission_key?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bc_2627_staff_group_submissions_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "bc_2627_staff_group_submissions_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      bc_product_tariff_sources: {
        Row: {
          created_at: string
          day_count: number
          duration_minutes: number
          import_status: string
          persons_per_lesson: number
          price_chf: number
          product_id: string | null
          season_id: string
          source_family: string
          source_id: string
          source_payload: NonNullable<Json>
          source_sha256: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day_count: number
          duration_minutes: number
          import_status: string
          persons_per_lesson: number
          price_chf: number
          product_id?: string | null
          season_id: string
          source_family: string
          source_id: string
          source_payload: NonNullable<Json>
          source_sha256: string
        }
        Update: {
          created_at?: string
          day_count?: number
          duration_minutes?: number
          import_status?: string
          persons_per_lesson?: number
          price_chf?: number
          product_id?: string | null
          season_id?: string
          source_family?: string
          source_id?: string
          source_payload?: NonNullable<Json>
          source_sha256?: string
        }
        Relationships: [
          {
            foreignKeyName: "bc_product_tariff_sources_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bc_product_tariff_sources_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      billing_partners: {
        Row: {
          address: string | null
          address_review_required: boolean
          billing_email: string | null
          city: string | null
          country: string | null
          created_at: string
          house_number: string | null
          id: string
          is_active: boolean
          name: string
          partner_type: string
          street: string | null
          updated_at: string
          zip: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          address_review_required?: boolean
          billing_email?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          house_number?: string | null
          id?: string
          is_active?: boolean
          name: string
          partner_type?: string
          street?: string | null
          updated_at?: string
          zip?: string | null
        }
        Update: {
          address?: string | null
          address_review_required?: boolean
          billing_email?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          house_number?: string | null
          id?: string
          is_active?: boolean
          name?: string
          partner_type?: string
          street?: string | null
          updated_at?: string
          zip?: string | null
        }
        Relationships: []
      }
      booking_cancellations: {
        Row: {
          amount_already_paid: number
          cancellation_reason: string
          cancellation_type: string
          cancelled_amount: number
          cancelled_at: string | null
          cancelled_by: string | null
          cancelled_item_ids: string[] | null
          created_at: string | null
          credit_action: string | null
          credit_amount: number
          customer_credit_id: string | null
          fee_according_to_agb: number
          fee_charged: number
          hours_before_start: number | null
          id: string
          original_booking_amount: number
          ticket_id: string
          waiver_reason: string | null
        }
        ComputedFields: never
        Insert: {
          amount_already_paid?: number
          cancellation_reason: string
          cancellation_type: string
          cancelled_amount: number
          cancelled_at?: string | null
          cancelled_by?: string | null
          cancelled_item_ids?: string[] | null
          created_at?: string | null
          credit_action?: string | null
          credit_amount?: number
          customer_credit_id?: string | null
          fee_according_to_agb: number
          fee_charged?: number
          hours_before_start?: number | null
          id?: string
          original_booking_amount: number
          ticket_id: string
          waiver_reason?: string | null
        }
        Update: {
          amount_already_paid?: number
          cancellation_reason?: string
          cancellation_type?: string
          cancelled_amount?: number
          cancelled_at?: string | null
          cancelled_by?: string | null
          cancelled_item_ids?: string[] | null
          created_at?: string | null
          credit_action?: string | null
          credit_amount?: number
          customer_credit_id?: string | null
          fee_according_to_agb?: number
          fee_charged?: number
          hours_before_start?: number | null
          id?: string
          original_booking_amount?: number
          ticket_id?: string
          waiver_reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "booking_cancellations_customer_credit_id_fkey"
            columns: ["customer_credit_id"]
            isOneToOne: false
            referencedRelation: "customer_credits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_cancellations_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "booking_cancellations_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_consents: {
        Row: {
          accepted_at: string
          agb_accepted: boolean
          agb_version: string
          created_at: string
          id: string
          ip_address: string | null
          privacy_accepted: boolean
          privacy_version: string
          raw_payload: Json | null
          source: string
          ticket_id: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at: string
          agb_accepted: boolean
          agb_version: string
          created_at?: string
          id?: string
          ip_address?: string | null
          privacy_accepted: boolean
          privacy_version: string
          raw_payload?: Json | null
          source: string
          ticket_id: string
          user_agent?: string | null
        }
        Update: {
          accepted_at?: string
          agb_accepted?: boolean
          agb_version?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          privacy_accepted?: boolean
          privacy_version?: string
          raw_payload?: Json | null
          source?: string
          ticket_id?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "booking_consents_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "booking_consents_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_email_deliveries: {
        Row: {
          attempts: number
          claimed_at: string | null
          created_at: string
          delivery_protocol: string | null
          email_log_id: string | null
          first_claimed_at: string | null
          frozen_payload: Json | null
          id: string
          idempotency_key: string
          invoice_id: string | null
          kind: string
          last_error: string | null
          last_error_code: string | null
          payload_digest: string | null
          provider_idempotency_key: string | null
          provider_message_id: string | null
          recipient_email: string
          sent_at: string | null
          status: string
          template_id: string | null
          ticket_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          claimed_at?: string | null
          created_at?: string
          delivery_protocol?: string | null
          email_log_id?: string | null
          first_claimed_at?: string | null
          frozen_payload?: Json | null
          id?: string
          idempotency_key: string
          invoice_id?: string | null
          kind: string
          last_error?: string | null
          last_error_code?: string | null
          payload_digest?: string | null
          provider_idempotency_key?: string | null
          provider_message_id?: string | null
          recipient_email: string
          sent_at?: string | null
          status?: string
          template_id?: string | null
          ticket_id: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          claimed_at?: string | null
          created_at?: string
          delivery_protocol?: string | null
          email_log_id?: string | null
          first_claimed_at?: string | null
          frozen_payload?: Json | null
          id?: string
          idempotency_key?: string
          invoice_id?: string | null
          kind?: string
          last_error?: string | null
          last_error_code?: string | null
          payload_digest?: string | null
          provider_idempotency_key?: string | null
          provider_message_id?: string | null
          recipient_email?: string
          sent_at?: string | null
          status?: string
          template_id?: string | null
          ticket_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_email_deliveries_email_log_id_fkey"
            columns: ["email_log_id"]
            isOneToOne: false
            referencedRelation: "email_logs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_email_deliveries_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "booking_email_deliveries_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_requests: {
        Row: {
          acknowledgement_sent_at: string | null
          converted_ticket_id: string | null
          created_at: string
          customer_data: NonNullable<Json>
          duration_hours: number | null
          estimated_price: number | null
          expires_at: string
          id: string
          magic_token: string
          notes: string | null
          participant_count: number
          participants_data: NonNullable<Json>
          processed_at: string | null
          processed_by: string | null
          product_id: string | null
          request_number: string
          requested_date: string
          requested_time_slot: string | null
          source: string
          sport_type: string
          status: string
          submission_key: string | null
          type: string
          voucher_code: string | null
          voucher_discount: number | null
        }
        ComputedFields: never
        Insert: {
          acknowledgement_sent_at?: string | null
          converted_ticket_id?: string | null
          created_at?: string
          customer_data?: NonNullable<Json>
          duration_hours?: number | null
          estimated_price?: number | null
          expires_at?: string
          id?: string
          magic_token?: string
          notes?: string | null
          participant_count?: number
          participants_data?: NonNullable<Json>
          processed_at?: string | null
          processed_by?: string | null
          product_id?: string | null
          request_number: string
          requested_date: string
          requested_time_slot?: string | null
          source?: string
          sport_type: string
          status?: string
          submission_key?: string | null
          type: string
          voucher_code?: string | null
          voucher_discount?: number | null
        }
        Update: {
          acknowledgement_sent_at?: string | null
          converted_ticket_id?: string | null
          created_at?: string
          customer_data?: NonNullable<Json>
          duration_hours?: number | null
          estimated_price?: number | null
          expires_at?: string
          id?: string
          magic_token?: string
          notes?: string | null
          participant_count?: number
          participants_data?: NonNullable<Json>
          processed_at?: string | null
          processed_by?: string | null
          product_id?: string | null
          request_number?: string
          requested_date?: string
          requested_time_slot?: string | null
          source?: string
          sport_type?: string
          status?: string
          submission_key?: string | null
          type?: string
          voucher_code?: string | null
          voucher_discount?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "booking_requests_converted_ticket_id_fkey"
            columns: ["converted_ticket_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "booking_requests_converted_ticket_id_fkey"
            columns: ["converted_ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_requests_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      cancellation_policy: {
        Row: {
          free_cancellation_hours: number | null
          id: string
          late_cancellation_percent: number | null
          no_show_percent: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          free_cancellation_hours?: number | null
          id?: string
          late_cancellation_percent?: number | null
          no_show_percent?: number | null
          updated_at?: string | null
        }
        Update: {
          free_cancellation_hours?: number | null
          id?: string
          late_cancellation_percent?: number | null
          no_show_percent?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      capabilities: {
        Row: {
          category: string | null
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          category?: string | null
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      closure_dates: {
        Row: {
          created_at: string | null
          date: string
          id: string
          reason: string | null
          season_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          date: string
          id?: string
          reason?: string | null
          season_id?: string | null
        }
        Update: {
          created_at?: string | null
          date?: string
          id?: string
          reason?: string | null
          season_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "closure_dates_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          ai_confidence_score: number | null
          ai_extracted_data: Json | null
          assigned_to: string | null
          booking_ready: boolean | null
          channel: string
          classification: string | null
          contact_identifier: string
          contact_name: string | null
          content: string
          created_at: string
          customer_id: string | null
          data_completeness: number | null
          detected_language: string | null
          direction: string
          external_message_id: string | null
          id: string
          matched_customer_id: string | null
          notes: string | null
          processed_at: string | null
          related_ticket_id: string | null
          status: string | null
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          ai_confidence_score?: number | null
          ai_extracted_data?: Json | null
          assigned_to?: string | null
          booking_ready?: boolean | null
          channel: string
          classification?: string | null
          contact_identifier: string
          contact_name?: string | null
          content: string
          created_at?: string
          customer_id?: string | null
          data_completeness?: number | null
          detected_language?: string | null
          direction?: string
          external_message_id?: string | null
          id?: string
          matched_customer_id?: string | null
          notes?: string | null
          processed_at?: string | null
          related_ticket_id?: string | null
          status?: string | null
          subject?: string | null
        }
        Update: {
          ai_confidence_score?: number | null
          ai_extracted_data?: Json | null
          assigned_to?: string | null
          booking_ready?: boolean | null
          channel?: string
          classification?: string | null
          contact_identifier?: string
          contact_name?: string | null
          content?: string
          created_at?: string
          customer_id?: string | null
          data_completeness?: number | null
          detected_language?: string | null
          direction?: string
          external_message_id?: string | null
          id?: string
          matched_customer_id?: string | null
          notes?: string | null
          processed_at?: string | null
          related_ticket_id?: string | null
          status?: string | null
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversations_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "conversations_matched_customer_id_fkey"
            columns: ["matched_customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_matched_customer_id_fkey"
            columns: ["matched_customer_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "conversations_related_ticket_id_fkey"
            columns: ["related_ticket_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "conversations_related_ticket_id_fkey"
            columns: ["related_ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      course_deletion_log: {
        Row: {
          course_id: string
          course_name: string
          deleted_at: string
          deleted_by: string | null
          id: string
          snapshot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          course_id: string
          course_name: string
          deleted_at?: string
          deleted_by?: string | null
          id?: string
          snapshot: NonNullable<Json>
        }
        Update: {
          course_id?: string
          course_name?: string
          deleted_at?: string
          deleted_by?: string | null
          id?: string
          snapshot?: NonNullable<Json>
        }
        Relationships: []
      }
      customer_contacts: {
        Row: {
          created_at: string | null
          customer_id: string
          email: string | null
          id: string
          is_primary: boolean | null
          name: string
          phone: string
          role: string | null
          sort_order: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          customer_id: string
          email?: string | null
          id?: string
          is_primary?: boolean | null
          name: string
          phone: string
          role?: string | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          customer_id?: string
          email?: string | null
          id?: string
          is_primary?: boolean | null
          name?: string
          phone?: string
          role?: string | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_contacts_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_contacts_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["customer_id"]
          },
        ]
      }
      customer_credit_usage: {
        Row: {
          amount_used: number
          credit_id: string
          id: string
          ticket_id: string | null
          used_at: string | null
          used_by: string | null
        }
        ComputedFields: never
        Insert: {
          amount_used: number
          credit_id: string
          id?: string
          ticket_id?: string | null
          used_at?: string | null
          used_by?: string | null
        }
        Update: {
          amount_used?: number
          credit_id?: string
          id?: string
          ticket_id?: string | null
          used_at?: string | null
          used_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_credit_usage_credit_id_fkey"
            columns: ["credit_id"]
            isOneToOne: false
            referencedRelation: "customer_credits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_credit_usage_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "customer_credit_usage_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_credits: {
        Row: {
          created_at: string | null
          created_by: string | null
          customer_id: string
          description: string
          id: string
          original_amount: number
          remaining_amount: number
          source_reference_id: string | null
          source_type: string
          status: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          customer_id: string
          description: string
          id?: string
          original_amount: number
          remaining_amount: number
          source_reference_id?: string | null
          source_type: string
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          customer_id?: string
          description?: string
          id?: string
          original_amount?: number
          remaining_amount?: number
          source_reference_id?: string | null
          source_type?: string
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_credits_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_credits_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["customer_id"]
          },
        ]
      }
      customer_participants: {
        Row: {
          birth_date: string | null
          created_at: string
          current_ski_level_id: string | null
          current_ski_training_id: string | null
          current_snowboard_level_id: string | null
          current_snowboard_training_id: string | null
          customer_id: string
          first_name: string
          id: string
          is_archived: boolean
          last_name: string | null
          level_current_season: string | null
          level_last_season: string | null
          merged_at: string | null
          merged_by: string | null
          merged_into_id: string | null
          notes: string | null
          self_assessed_ski_level: string | null
          self_assessed_snowboard_level: string | null
          sport: string | null
        }
        ComputedFields: never
        Insert: {
          birth_date?: string | null
          created_at?: string
          current_ski_level_id?: string | null
          current_ski_training_id?: string | null
          current_snowboard_level_id?: string | null
          current_snowboard_training_id?: string | null
          customer_id: string
          first_name: string
          id?: string
          is_archived?: boolean
          last_name?: string | null
          level_current_season?: string | null
          level_last_season?: string | null
          merged_at?: string | null
          merged_by?: string | null
          merged_into_id?: string | null
          notes?: string | null
          self_assessed_ski_level?: string | null
          self_assessed_snowboard_level?: string | null
          sport?: string | null
        }
        Update: {
          birth_date?: string | null
          created_at?: string
          current_ski_level_id?: string | null
          current_ski_training_id?: string | null
          current_snowboard_level_id?: string | null
          current_snowboard_training_id?: string | null
          customer_id?: string
          first_name?: string
          id?: string
          is_archived?: boolean
          last_name?: string | null
          level_current_season?: string | null
          level_last_season?: string | null
          merged_at?: string | null
          merged_by?: string | null
          merged_into_id?: string | null
          notes?: string | null
          self_assessed_ski_level?: string | null
          self_assessed_snowboard_level?: string | null
          sport?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_participants_current_ski_level_id_fkey"
            columns: ["current_ski_level_id"]
            isOneToOne: false
            referencedRelation: "skill_levels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_participants_current_ski_training_id_fkey"
            columns: ["current_ski_training_id"]
            isOneToOne: false
            referencedRelation: "group_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_participants_current_snowboard_level_id_fkey"
            columns: ["current_snowboard_level_id"]
            isOneToOne: false
            referencedRelation: "skill_levels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_participants_current_snowboard_training_id_fkey"
            columns: ["current_snowboard_training_id"]
            isOneToOne: false
            referencedRelation: "group_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_participants_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_participants_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "customer_participants_merged_into_id_fkey"
            columns: ["merged_into_id"]
            isOneToOne: false
            referencedRelation: "customer_participants"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          additional_emails: Json | null
          additional_phones: Json | null
          billing_email: string | null
          city: string | null
          country: string | null
          created_at: string
          customer_number: string | null
          customer_type: string | null
          email: string | null
          first_name: string | null
          holiday_address: string
          house_number: string | null
          id: string
          is_archived: boolean
          kulanz_score: number | null
          language: string | null
          last_name: string
          marketing_consent: boolean | null
          merged_at: string | null
          merged_by: string | null
          merged_into_id: string | null
          notes: string | null
          organization_name: string | null
          phone: string | null
          preferred_channel: string | null
          street: string | null
          zip: string | null
        }
        ComputedFields: never
        Insert: {
          additional_emails?: Json | null
          additional_phones?: Json | null
          billing_email?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          customer_number?: string | null
          customer_type?: string | null
          email?: string | null
          first_name?: string | null
          holiday_address?: string
          house_number?: string | null
          id?: string
          is_archived?: boolean
          kulanz_score?: number | null
          language?: string | null
          last_name: string
          marketing_consent?: boolean | null
          merged_at?: string | null
          merged_by?: string | null
          merged_into_id?: string | null
          notes?: string | null
          organization_name?: string | null
          phone?: string | null
          preferred_channel?: string | null
          street?: string | null
          zip?: string | null
        }
        Update: {
          additional_emails?: Json | null
          additional_phones?: Json | null
          billing_email?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          customer_number?: string | null
          customer_type?: string | null
          email?: string | null
          first_name?: string | null
          holiday_address?: string
          house_number?: string | null
          id?: string
          is_archived?: boolean
          kulanz_score?: number | null
          language?: string | null
          last_name?: string
          marketing_consent?: boolean | null
          merged_at?: string | null
          merged_by?: string | null
          merged_into_id?: string | null
          notes?: string | null
          organization_name?: string | null
          phone?: string | null
          preferred_channel?: string | null
          street?: string | null
          zip?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customers_merged_into_id_fkey"
            columns: ["merged_into_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customers_merged_into_id_fkey"
            columns: ["merged_into_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["customer_id"]
          },
        ]
      }
      daily_reconciliations: {
        Row: {
          card_actual: number | null
          card_expected: number
          cash_actual: number | null
          cash_expected: number
          closed_at: string | null
          closed_by: string | null
          closed_by_name: string | null
          created_at: string
          date: string
          difference: number
          difference_acknowledged: boolean
          difference_reason: string | null
          id: string
          notes: string | null
          status: string
          total_bookings: number
          total_hours: number
          total_instructors: number
          total_revenue: number
          twint_actual: number | null
          twint_expected: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          card_actual?: number | null
          card_expected?: number
          cash_actual?: number | null
          cash_expected?: number
          closed_at?: string | null
          closed_by?: string | null
          closed_by_name?: string | null
          created_at?: string
          date: string
          difference?: number
          difference_acknowledged?: boolean
          difference_reason?: string | null
          id?: string
          notes?: string | null
          status?: string
          total_bookings?: number
          total_hours?: number
          total_instructors?: number
          total_revenue?: number
          twint_actual?: number | null
          twint_expected?: number
          updated_at?: string
        }
        Update: {
          card_actual?: number | null
          card_expected?: number
          cash_actual?: number | null
          cash_expected?: number
          closed_at?: string | null
          closed_by?: string | null
          closed_by_name?: string | null
          created_at?: string
          date?: string
          difference?: number
          difference_acknowledged?: boolean
          difference_reason?: string | null
          id?: string
          notes?: string | null
          status?: string
          total_bookings?: number
          total_hours?: number
          total_instructors?: number
          total_revenue?: number
          twint_actual?: number | null
          twint_expected?: number
          updated_at?: string
        }
        Relationships: []
      }
      daily_task_completions: {
        Row: {
          completed_at: string | null
          completed_by: string | null
          completed_date: string
          id: string
          template_id: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          completed_by?: string | null
          completed_date: string
          id?: string
          template_id?: string | null
        }
        Update: {
          completed_at?: string | null
          completed_by?: string | null
          completed_date?: string
          id?: string
          template_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "daily_task_completions_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "daily_task_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_task_templates: {
        Row: {
          created_at: string | null
          due_time: string | null
          id: string
          is_active: boolean | null
          linked_action: string | null
          recurrence: string
          sort_order: number | null
          title: string
          updated_at: string | null
          weekdays: number[] | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          due_time?: string | null
          id?: string
          is_active?: boolean | null
          linked_action?: string | null
          recurrence: string
          sort_order?: number | null
          title: string
          updated_at?: string | null
          weekdays?: number[] | null
        }
        Update: {
          created_at?: string | null
          due_time?: string | null
          id?: string
          is_active?: boolean | null
          linked_action?: string | null
          recurrence?: string
          sort_order?: number | null
          title?: string
          updated_at?: string | null
          weekdays?: number[] | null
        }
        Relationships: []
      }
      email_logs: {
        Row: {
          click_count: number | null
          clicked_at: string | null
          created_at: string | null
          delivered_at: string | null
          delivery_id: string | null
          error_message: string | null
          id: string
          metadata: Json | null
          open_count: number | null
          opened_at: string | null
          provider_message_id: string | null
          recipient_email: string
          recipient_name: string | null
          sent_at: string | null
          status: string
          subject: string
          template_id: string | null
        }
        ComputedFields: never
        Insert: {
          click_count?: number | null
          clicked_at?: string | null
          created_at?: string | null
          delivered_at?: string | null
          delivery_id?: string | null
          error_message?: string | null
          id?: string
          metadata?: Json | null
          open_count?: number | null
          opened_at?: string | null
          provider_message_id?: string | null
          recipient_email: string
          recipient_name?: string | null
          sent_at?: string | null
          status?: string
          subject: string
          template_id?: string | null
        }
        Update: {
          click_count?: number | null
          clicked_at?: string | null
          created_at?: string | null
          delivered_at?: string | null
          delivery_id?: string | null
          error_message?: string | null
          id?: string
          metadata?: Json | null
          open_count?: number | null
          opened_at?: string | null
          provider_message_id?: string | null
          recipient_email?: string
          recipient_name?: string | null
          sent_at?: string | null
          status?: string
          subject?: string
          template_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_logs_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "email_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      email_templates: {
        Row: {
          attachments: Json | null
          body_html: string
          body_text: string | null
          created_at: string | null
          id: string
          is_active: boolean | null
          name: string
          subject: string
          trigger: string
          updated_at: string | null
          variables: Json | null
        }
        ComputedFields: never
        Insert: {
          attachments?: Json | null
          body_html: string
          body_text?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          subject: string
          trigger: string
          updated_at?: string | null
          variables?: Json | null
        }
        Update: {
          attachments?: Json | null
          body_html?: string
          body_text?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          subject?: string
          trigger?: string
          updated_at?: string | null
          variables?: Json | null
        }
        Relationships: []
      }
      entity_merges: {
        Row: {
          created_at: string
          entity_type: string
          field_resolution: NonNullable<Json>
          id: string
          performed_at: string
          performed_by: string | null
          relationship_summary: NonNullable<Json>
          rollback_until: string | null
          rolled_back_at: string | null
          rolled_back_by: string | null
          source_id: string
          target_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_type: string
          field_resolution?: NonNullable<Json>
          id?: string
          performed_at?: string
          performed_by?: string | null
          relationship_summary?: NonNullable<Json>
          rollback_until?: string | null
          rolled_back_at?: string | null
          rolled_back_by?: string | null
          source_id: string
          target_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          entity_type?: string
          field_resolution?: NonNullable<Json>
          id?: string
          performed_at?: string
          performed_by?: string | null
          relationship_summary?: NonNullable<Json>
          rollback_until?: string | null
          rolled_back_at?: string | null
          rolled_back_by?: string | null
          source_id?: string
          target_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      event_categories: {
        Row: {
          age_group: string | null
          category_type: string
          color: string | null
          created_at: string | null
          discipline: string | null
          event_id: string
          id: string
          name: string
          sort_order: number | null
          start_number_from: number | null
          start_number_to: number | null
          start_time: string | null
          training_id: string | null
        }
        ComputedFields: never
        Insert: {
          age_group?: string | null
          category_type: string
          color?: string | null
          created_at?: string | null
          discipline?: string | null
          event_id: string
          id?: string
          name: string
          sort_order?: number | null
          start_number_from?: number | null
          start_number_to?: number | null
          start_time?: string | null
          training_id?: string | null
        }
        Update: {
          age_group?: string | null
          category_type?: string
          color?: string | null
          created_at?: string | null
          discipline?: string | null
          event_id?: string
          id?: string
          name?: string
          sort_order?: number | null
          start_number_from?: number | null
          start_number_to?: number | null
          start_time?: string | null
          training_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_categories_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_categories_training_id_fkey"
            columns: ["training_id"]
            isOneToOne: false
            referencedRelation: "group_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      event_participants: {
        Row: {
          category_id: string
          checked_in: boolean | null
          checked_in_at: string | null
          confirmed_by_instructor: string | null
          created_at: string | null
          days_attended: number | null
          disqualification_reason: string | null
          event_id: string
          fee_amount: number | null
          finish_time_ms: number | null
          guest_birth_year: number | null
          guest_email: string | null
          guest_first_name: string | null
          guest_last_name: string | null
          guest_phone: string | null
          id: string
          is_disqualified: boolean | null
          opt_out_reason: string | null
          opted_out: boolean | null
          participant_id: string | null
          payment_status: string | null
          rank_in_category: number | null
          source: string
          start_number: number | null
          ticket_item_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          category_id: string
          checked_in?: boolean | null
          checked_in_at?: string | null
          confirmed_by_instructor?: string | null
          created_at?: string | null
          days_attended?: number | null
          disqualification_reason?: string | null
          event_id: string
          fee_amount?: number | null
          finish_time_ms?: number | null
          guest_birth_year?: number | null
          guest_email?: string | null
          guest_first_name?: string | null
          guest_last_name?: string | null
          guest_phone?: string | null
          id?: string
          is_disqualified?: boolean | null
          opt_out_reason?: string | null
          opted_out?: boolean | null
          participant_id?: string | null
          payment_status?: string | null
          rank_in_category?: number | null
          source: string
          start_number?: number | null
          ticket_item_id?: string | null
          updated_at?: string | null
        }
        Update: {
          category_id?: string
          checked_in?: boolean | null
          checked_in_at?: string | null
          confirmed_by_instructor?: string | null
          created_at?: string | null
          days_attended?: number | null
          disqualification_reason?: string | null
          event_id?: string
          fee_amount?: number | null
          finish_time_ms?: number | null
          guest_birth_year?: number | null
          guest_email?: string | null
          guest_first_name?: string | null
          guest_last_name?: string | null
          guest_phone?: string | null
          id?: string
          is_disqualified?: boolean | null
          opt_out_reason?: string | null
          opted_out?: boolean | null
          participant_id?: string | null
          payment_status?: string | null
          rank_in_category?: number | null
          source?: string
          start_number?: number | null
          ticket_item_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_participants_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "event_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_participants_confirmed_by_instructor_fkey"
            columns: ["confirmed_by_instructor"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_participants_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_participants_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "customer_participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_participants_ticket_item_id_fkey"
            columns: ["ticket_item_id"]
            isOneToOne: false
            referencedRelation: "ticket_items"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          course_race_time: string | null
          created_at: string | null
          event_date: string
          event_type: string | null
          guest_fee: number | null
          guest_race_time: string | null
          id: string
          instructor_deadline: string | null
          name: string
          reserve_per_group: number | null
          result_ceremony_time: string | null
          status: string | null
          total_numbers: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          course_race_time?: string | null
          created_at?: string | null
          event_date: string
          event_type?: string | null
          guest_fee?: number | null
          guest_race_time?: string | null
          id?: string
          instructor_deadline?: string | null
          name?: string
          reserve_per_group?: number | null
          result_ceremony_time?: string | null
          status?: string | null
          total_numbers?: number | null
          updated_at?: string | null
        }
        Update: {
          course_race_time?: string | null
          created_at?: string | null
          event_date?: string
          event_type?: string | null
          guest_fee?: number | null
          guest_race_time?: string | null
          id?: string
          instructor_deadline?: string | null
          name?: string
          reserve_per_group?: number | null
          result_ceremony_time?: string | null
          status?: string | null
          total_numbers?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      group_course_enrollments: {
        Row: {
          attendance_status: string | null
          checked_in_at: string | null
          created_at: string | null
          id: string
          instance_id: string
          notes: string | null
          original_course_id: string | null
          participant_id: string | null
          ticket_item_id: string | null
          training_group_id: string | null
        }
        ComputedFields: never
        Insert: {
          attendance_status?: string | null
          checked_in_at?: string | null
          created_at?: string | null
          id?: string
          instance_id: string
          notes?: string | null
          original_course_id?: string | null
          participant_id?: string | null
          ticket_item_id?: string | null
          training_group_id?: string | null
        }
        Update: {
          attendance_status?: string | null
          checked_in_at?: string | null
          created_at?: string | null
          id?: string
          instance_id?: string
          notes?: string | null
          original_course_id?: string | null
          participant_id?: string | null
          ticket_item_id?: string | null
          training_group_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "group_course_enrollments_instance_id_fkey"
            columns: ["instance_id"]
            isOneToOne: false
            referencedRelation: "group_course_instances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_course_enrollments_original_course_id_fkey"
            columns: ["original_course_id"]
            isOneToOne: false
            referencedRelation: "group_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_course_enrollments_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "customer_participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_course_enrollments_ticket_item_id_fkey"
            columns: ["ticket_item_id"]
            isOneToOne: false
            referencedRelation: "ticket_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_course_enrollments_training_group_id_fkey"
            columns: ["training_group_id"]
            isOneToOne: false
            referencedRelation: "training_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      group_course_instances: {
        Row: {
          assistant_instructor_id: string | null
          course_id: string
          created_at: string | null
          current_participants: number | null
          date: string
          end_time: string
          id: string
          instructor_id: string | null
          notes: string | null
          schedule_id: string | null
          start_time: string
          status: string | null
        }
        ComputedFields: never
        Insert: {
          assistant_instructor_id?: string | null
          course_id: string
          created_at?: string | null
          current_participants?: number | null
          date: string
          end_time: string
          id?: string
          instructor_id?: string | null
          notes?: string | null
          schedule_id?: string | null
          start_time: string
          status?: string | null
        }
        Update: {
          assistant_instructor_id?: string | null
          course_id?: string
          created_at?: string | null
          current_participants?: number | null
          date?: string
          end_time?: string
          id?: string
          instructor_id?: string | null
          notes?: string | null
          schedule_id?: string | null
          start_time?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "group_course_instances_assistant_instructor_id_fkey"
            columns: ["assistant_instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_course_instances_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "group_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_course_instances_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_course_instances_schedule_id_fkey"
            columns: ["schedule_id"]
            isOneToOne: false
            referencedRelation: "group_course_schedules"
            referencedColumns: ["id"]
          },
        ]
      }
      group_course_schedules: {
        Row: {
          course_id: string
          created_at: string | null
          day_of_week: number
          end_time: string
          id: string
          is_active: boolean | null
          start_time: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string | null
          day_of_week: number
          end_time: string
          id?: string
          is_active?: boolean | null
          start_time: string
        }
        Update: {
          course_id?: string
          created_at?: string | null
          day_of_week?: number
          end_time?: string
          id?: string
          is_active?: boolean | null
          start_time?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_course_schedules_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "group_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      group_courses: {
        Row: {
          archived_at: string | null
          archived_by: string | null
          color: string | null
          course_type: string | null
          created_at: string | null
          description: string | null
          discipline: string
          id: string
          is_active: boolean | null
          is_internal: boolean | null
          max_age: number | null
          max_participants: number
          meeting_point: string | null
          min_age: number | null
          min_participants: number | null
          name: string
          next_training_id: string | null
          period_end_date: string | null
          period_start_date: string | null
          price_full_week: number | null
          price_per_day: number
          product_id: string | null
          skill_level_id: string | null
          sort_order: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_by?: string | null
          color?: string | null
          course_type?: string | null
          created_at?: string | null
          description?: string | null
          discipline?: string
          id?: string
          is_active?: boolean | null
          is_internal?: boolean | null
          max_age?: number | null
          max_participants?: number
          meeting_point?: string | null
          min_age?: number | null
          min_participants?: number | null
          name: string
          next_training_id?: string | null
          period_end_date?: string | null
          period_start_date?: string | null
          price_full_week?: number | null
          price_per_day: number
          product_id?: string | null
          skill_level_id?: string | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          archived_at?: string | null
          archived_by?: string | null
          color?: string | null
          course_type?: string | null
          created_at?: string | null
          description?: string | null
          discipline?: string
          id?: string
          is_active?: boolean | null
          is_internal?: boolean | null
          max_age?: number | null
          max_participants?: number
          meeting_point?: string | null
          min_age?: number | null
          min_participants?: number | null
          name?: string
          next_training_id?: string | null
          period_end_date?: string | null
          period_start_date?: string | null
          price_full_week?: number | null
          price_per_day?: number
          product_id?: string | null
          skill_level_id?: string | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "group_courses_next_training_id_fkey"
            columns: ["next_training_id"]
            isOneToOne: false
            referencedRelation: "group_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_courses_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_courses_skill_level_id_fkey"
            columns: ["skill_level_id"]
            isOneToOne: false
            referencedRelation: "skill_levels"
            referencedColumns: ["id"]
          },
        ]
      }
      groups: {
        Row: {
          created_at: string
          end_date: string
          id: string
          instructor_id: string | null
          level: string
          max_participants: number | null
          meeting_point: string | null
          min_participants: number | null
          name: string
          notes: string | null
          sport: string | null
          start_date: string
          status: string | null
          time_afternoon_end: string | null
          time_afternoon_start: string | null
          time_morning_end: string | null
          time_morning_start: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_date: string
          id?: string
          instructor_id?: string | null
          level: string
          max_participants?: number | null
          meeting_point?: string | null
          min_participants?: number | null
          name: string
          notes?: string | null
          sport?: string | null
          start_date: string
          status?: string | null
          time_afternoon_end?: string | null
          time_afternoon_start?: string | null
          time_morning_end?: string | null
          time_morning_start?: string | null
        }
        Update: {
          created_at?: string
          end_date?: string
          id?: string
          instructor_id?: string | null
          level?: string
          max_participants?: number | null
          meeting_point?: string | null
          min_participants?: number | null
          name?: string
          notes?: string | null
          sport?: string | null
          start_date?: string
          status?: string | null
          time_afternoon_end?: string | null
          time_afternoon_start?: string | null
          time_morning_end?: string | null
          time_morning_start?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "groups_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      high_season_periods: {
        Row: {
          created_at: string | null
          end_date: string
          id: string
          name: string
          season_id: string | null
          start_date: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          end_date: string
          id?: string
          name: string
          season_id?: string | null
          start_date: string
        }
        Update: {
          created_at?: string | null
          end_date?: string
          id?: string
          name?: string
          season_id?: string | null
          start_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "high_season_periods_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      instructor_absences: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          created_by: string | null
          end_date: string
          id: string
          instructor_id: string
          is_full_day: boolean | null
          reason: string | null
          rejection_reason: string | null
          requested_by: string | null
          start_date: string
          status: string
          time_end: string | null
          time_start: string | null
          type: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string | null
          end_date: string
          id?: string
          instructor_id: string
          is_full_day?: boolean | null
          reason?: string | null
          rejection_reason?: string | null
          requested_by?: string | null
          start_date: string
          status?: string
          time_end?: string | null
          time_start?: string | null
          type: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string | null
          end_date?: string
          id?: string
          instructor_id?: string
          is_full_day?: boolean | null
          reason?: string | null
          rejection_reason?: string | null
          requested_by?: string | null
          start_date?: string
          status?: string
          time_end?: string | null
          time_start?: string | null
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "instructor_absences_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      instructor_activity_log: {
        Row: {
          activity_type: string
          created_at: string
          created_by_user_id: string | null
          description: string
          id: string
          instructor_id: string
          metadata: Json | null
          ticket_item_id: string
        }
        ComputedFields: never
        Insert: {
          activity_type: string
          created_at?: string
          created_by_user_id?: string | null
          description: string
          id?: string
          instructor_id: string
          metadata?: Json | null
          ticket_item_id: string
        }
        Update: {
          activity_type?: string
          created_at?: string
          created_by_user_id?: string | null
          description?: string
          id?: string
          instructor_id?: string
          metadata?: Json | null
          ticket_item_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "instructor_activity_log_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instructor_activity_log_ticket_item_id_fkey"
            columns: ["ticket_item_id"]
            isOneToOne: false
            referencedRelation: "ticket_items"
            referencedColumns: ["id"]
          },
        ]
      }
      instructor_capabilities: {
        Row: {
          capability_id: string
          created_at: string
          id: string
          instructor_id: string
        }
        ComputedFields: never
        Insert: {
          capability_id: string
          created_at?: string
          id?: string
          instructor_id: string
        }
        Update: {
          capability_id?: string
          created_at?: string
          id?: string
          instructor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "instructor_capabilities_capability_id_fkey"
            columns: ["capability_id"]
            isOneToOne: false
            referencedRelation: "capabilities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instructor_capabilities_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      instructor_deployment_windows: {
        Row: {
          created_at: string
          id: string
          import_run_id: string | null
          instructor_id: string
          source: string
          valid_from: string
          valid_until: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          import_run_id?: string | null
          instructor_id: string
          source: string
          valid_from: string
          valid_until: string
        }
        Update: {
          created_at?: string
          id?: string
          import_run_id?: string | null
          instructor_id?: string
          source?: string
          valid_from?: string
          valid_until?: string
        }
        Relationships: [
          {
            foreignKeyName: "instructor_deployment_windows_import_run_id_fkey"
            columns: ["import_run_id"]
            isOneToOne: false
            referencedRelation: "instructor_import_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instructor_deployment_windows_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      instructor_hr_private: {
        Row: {
          ahv_raw: string | null
          assignments: NonNullable<Json>
          bank_raw: string | null
          instructor_id: string
          source_import_run_id: string | null
          source_provenance: NonNullable<Json>
          unresolved: NonNullable<Json>
          updated_at: string
          wage_raw: string | null
        }
        ComputedFields: never
        Insert: {
          ahv_raw?: string | null
          assignments?: NonNullable<Json>
          bank_raw?: string | null
          instructor_id: string
          source_import_run_id?: string | null
          source_provenance?: NonNullable<Json>
          unresolved?: NonNullable<Json>
          updated_at?: string
          wage_raw?: string | null
        }
        Update: {
          ahv_raw?: string | null
          assignments?: NonNullable<Json>
          bank_raw?: string | null
          instructor_id?: string
          source_import_run_id?: string | null
          source_provenance?: NonNullable<Json>
          unresolved?: NonNullable<Json>
          updated_at?: string
          wage_raw?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "instructor_hr_private_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: true
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instructor_hr_private_source_import_run_id_fkey"
            columns: ["source_import_run_id"]
            isOneToOne: false
            referencedRelation: "instructor_import_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      instructor_import_ledger: {
        Row: {
          captured_at: string
          hr_private_present: boolean | null
          hr_private_row: Json | null
          id: string
          instructor_id: string
          instructor_row: Json | null
          kind: string
          photo_rows: NonNullable<Json>
          row_sha256: string
          run_id: string
          source_id: string
          source_link_present: boolean | null
          source_link_row: Json | null
          staging_id: string
          window_rows: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          captured_at?: string
          hr_private_present?: boolean | null
          hr_private_row?: Json | null
          id?: string
          instructor_id: string
          instructor_row?: Json | null
          kind: string
          photo_rows?: NonNullable<Json>
          row_sha256: string
          run_id: string
          source_id: string
          source_link_present?: boolean | null
          source_link_row?: Json | null
          staging_id: string
          window_rows?: NonNullable<Json>
        }
        Update: {
          captured_at?: string
          hr_private_present?: boolean | null
          hr_private_row?: Json | null
          id?: string
          instructor_id?: string
          instructor_row?: Json | null
          kind?: string
          photo_rows?: NonNullable<Json>
          row_sha256?: string
          run_id?: string
          source_id?: string
          source_link_present?: boolean | null
          source_link_row?: Json | null
          staging_id?: string
          window_rows?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "instructor_import_ledger_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "instructor_import_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instructor_import_ledger_staging_id_fkey"
            columns: ["staging_id"]
            isOneToOne: false
            referencedRelation: "instructor_import_staging"
            referencedColumns: ["id"]
          },
        ]
      }
      instructor_import_runs: {
        Row: {
          applied_at: string | null
          apply_started_at: string | null
          apply_started_by: string | null
          counts: NonNullable<Json>
          created_at: string
          created_by: string
          id: string
          rollout: string
          source_system: string
          status: string
          updated_at: string
          xlsx_sha256: string
          zip_sha256: string | null
        }
        ComputedFields: never
        Insert: {
          applied_at?: string | null
          apply_started_at?: string | null
          apply_started_by?: string | null
          counts?: NonNullable<Json>
          created_at?: string
          created_by: string
          id?: string
          rollout: string
          source_system: string
          status?: string
          updated_at?: string
          xlsx_sha256: string
          zip_sha256?: string | null
        }
        Update: {
          applied_at?: string | null
          apply_started_at?: string | null
          apply_started_by?: string | null
          counts?: NonNullable<Json>
          created_at?: string
          created_by?: string
          id?: string
          rollout?: string
          source_system?: string
          status?: string
          updated_at?: string
          xlsx_sha256?: string
          zip_sha256?: string | null
        }
        Relationships: []
      }
      instructor_import_staging: {
        Row: {
          applied_at: string | null
          applied_instructor_id: string | null
          apply_payload: Json | null
          assignments: NonNullable<Json>
          batch_status: string
          classification: string
          confidence: string
          created_at: string
          decision: string | null
          diff: NonNullable<Json>
          error: string | null
          id: string
          normalized: NonNullable<Json>
          photo: Json | null
          photo_status: string
          private_payload: NonNullable<Json>
          reasons: string[]
          review_snapshot: Json | null
          run_id: string
          source_checksum: string
          source_id: string
          target_instructor_id: string | null
          windows: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          applied_at?: string | null
          applied_instructor_id?: string | null
          apply_payload?: Json | null
          assignments?: NonNullable<Json>
          batch_status?: string
          classification: string
          confidence: string
          created_at?: string
          decision?: string | null
          diff?: NonNullable<Json>
          error?: string | null
          id?: string
          normalized: NonNullable<Json>
          photo?: Json | null
          photo_status?: string
          private_payload?: NonNullable<Json>
          reasons?: string[]
          review_snapshot?: Json | null
          run_id: string
          source_checksum: string
          source_id: string
          target_instructor_id?: string | null
          windows?: NonNullable<Json>
        }
        Update: {
          applied_at?: string | null
          applied_instructor_id?: string | null
          apply_payload?: Json | null
          assignments?: NonNullable<Json>
          batch_status?: string
          classification?: string
          confidence?: string
          created_at?: string
          decision?: string | null
          diff?: NonNullable<Json>
          error?: string | null
          id?: string
          normalized?: NonNullable<Json>
          photo?: Json | null
          photo_status?: string
          private_payload?: NonNullable<Json>
          reasons?: string[]
          review_snapshot?: Json | null
          run_id?: string
          source_checksum?: string
          source_id?: string
          target_instructor_id?: string | null
          windows?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "instructor_import_staging_applied_instructor_id_fkey"
            columns: ["applied_instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instructor_import_staging_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "instructor_import_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instructor_import_staging_target_instructor_id_fkey"
            columns: ["target_instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      instructor_live_status: {
        Row: {
          instructor_id: string
          real_time_status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          instructor_id: string
          real_time_status?: string | null
          updated_at?: string
        }
        Update: {
          instructor_id?: string
          real_time_status?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "instructor_live_status_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: true
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      instructor_notification_queue: {
        Row: {
          created_at: string | null
          error_message: string | null
          group_instance_id: string | null
          id: string
          instructor_id: string
          notification_type: string
          processed_at: string | null
          status: string
          template_data: NonNullable<Json>
          ticket_item_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          error_message?: string | null
          group_instance_id?: string | null
          id?: string
          instructor_id: string
          notification_type: string
          processed_at?: string | null
          status?: string
          template_data?: NonNullable<Json>
          ticket_item_id?: string | null
        }
        Update: {
          created_at?: string | null
          error_message?: string | null
          group_instance_id?: string | null
          id?: string
          instructor_id?: string
          notification_type?: string
          processed_at?: string | null
          status?: string
          template_data?: NonNullable<Json>
          ticket_item_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "instructor_notification_queue_group_instance_id_fkey"
            columns: ["group_instance_id"]
            isOneToOne: false
            referencedRelation: "group_course_instances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instructor_notification_queue_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instructor_notification_queue_ticket_item_id_fkey"
            columns: ["ticket_item_id"]
            isOneToOne: false
            referencedRelation: "ticket_items"
            referencedColumns: ["id"]
          },
        ]
      }
      instructor_photos: {
        Row: {
          created_at: string
          height: number | null
          id: string
          instructor_id: string
          is_current: boolean
          origin: string
          source_sha256: string | null
          storage_path: string
          width: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          height?: number | null
          id?: string
          instructor_id: string
          is_current?: boolean
          origin: string
          source_sha256?: string | null
          storage_path: string
          width?: number | null
        }
        Update: {
          created_at?: string
          height?: number | null
          id?: string
          instructor_id?: string
          is_current?: boolean
          origin?: string
          source_sha256?: string | null
          storage_path?: string
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "instructor_photos_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      instructor_recurring_blocks: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string | null
          end_time: string
          id: string
          instructor_id: string
          is_active: boolean | null
          preset_type: string | null
          reason: string | null
          rejection_reason: string | null
          requested_at: string | null
          start_time: string
          status: string | null
          updated_at: string | null
          valid_from: string
          valid_until: string | null
          weekdays: number[]
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string | null
          end_time: string
          id?: string
          instructor_id: string
          is_active?: boolean | null
          preset_type?: string | null
          reason?: string | null
          rejection_reason?: string | null
          requested_at?: string | null
          start_time: string
          status?: string | null
          updated_at?: string | null
          valid_from: string
          valid_until?: string | null
          weekdays: number[]
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string | null
          end_time?: string
          id?: string
          instructor_id?: string
          is_active?: boolean | null
          preset_type?: string | null
          reason?: string | null
          rejection_reason?: string | null
          requested_at?: string | null
          start_time?: string
          status?: string | null
          updated_at?: string | null
          valid_from?: string
          valid_until?: string | null
          weekdays?: number[]
        }
        Relationships: [
          {
            foreignKeyName: "instructor_recurring_blocks_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      instructor_source_links: {
        Row: {
          created_at: string
          id: string
          instructor_id: string
          last_import_run_id: string | null
          rollout: string
          source_checksum: string
          source_id: string
          source_system: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          instructor_id: string
          last_import_run_id?: string | null
          rollout: string
          source_checksum: string
          source_id: string
          source_system: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          instructor_id?: string
          last_import_run_id?: string | null
          rollout?: string
          source_checksum?: string
          source_id?: string
          source_system?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "instructor_source_links_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instructor_source_links_last_import_run_id_fkey"
            columns: ["last_import_run_id"]
            isOneToOne: false
            referencedRelation: "instructor_import_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      instructor_test_tokens: {
        Row: {
          created_at: string | null
          expires_at: string | null
          id: string
          instructor_id: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          expires_at?: string | null
          id?: string
          instructor_id: string
          token: string
        }
        Update: {
          created_at?: string | null
          expires_at?: string | null
          id?: string
          instructor_id?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "instructor_test_tokens_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      instructor_user_links: {
        Row: {
          created_at: string
          created_by: string | null
          instructor_id: string
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          instructor_id: string
          source?: string
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          instructor_id?: string
          source?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "instructor_user_links_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: true
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      instructors: {
        Row: {
          ahv_number: string | null
          avatar_url: string | null
          bank_name: string | null
          birth_date: string | null
          city: string | null
          country: string | null
          created_at: string
          email: string | null
          entry_date: string | null
          first_name: string
          gender: string | null
          hourly_rate: number | null
          iban: string | null
          id: string
          instructor_type: Database["public"]["Enums"]["instructor_role_type"]
          languages: string[] | null
          last_name: string
          level: string | null
          notes: string | null
          phone: string | null
          real_time_status: string | null
          role: string | null
          roles: string[] | null
          show_on_website: boolean
          specialization: string | null
          status: string | null
          street: string | null
          website_role_title: string | null
          website_snowli_fact: string | null
          website_teaser: string
          zip: string | null
        }
        ComputedFields: never
        Insert: {
          ahv_number?: string | null
          avatar_url?: string | null
          bank_name?: string | null
          birth_date?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          entry_date?: string | null
          first_name: string
          gender?: string | null
          hourly_rate?: number | null
          iban?: string | null
          id?: string
          instructor_type?: Database["public"]["Enums"]["instructor_role_type"]
          languages?: string[] | null
          last_name: string
          level?: string | null
          notes?: string | null
          phone?: string | null
          real_time_status?: string | null
          role?: string | null
          roles?: string[] | null
          show_on_website?: boolean
          specialization?: string | null
          status?: string | null
          street?: string | null
          website_role_title?: string | null
          website_snowli_fact?: string | null
          website_teaser?: string
          zip?: string | null
        }
        Update: {
          ahv_number?: string | null
          avatar_url?: string | null
          bank_name?: string | null
          birth_date?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          entry_date?: string | null
          first_name?: string
          gender?: string | null
          hourly_rate?: number | null
          iban?: string | null
          id?: string
          instructor_type?: Database["public"]["Enums"]["instructor_role_type"]
          languages?: string[] | null
          last_name?: string
          level?: string | null
          notes?: string | null
          phone?: string | null
          real_time_status?: string | null
          role?: string | null
          roles?: string[] | null
          show_on_website?: boolean
          specialization?: string | null
          status?: string | null
          street?: string | null
          website_role_title?: string | null
          website_snowli_fact?: string | null
          website_teaser?: string
          zip?: string | null
        }
        Relationships: []
      }
      inventory_categories: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      inventory_items: {
        Row: {
          category_id: string | null
          color: string | null
          condition: Database["public"]["Enums"]["inventory_condition"]
          created_at: string
          id: string
          inventory_number: string | null
          name: string
          size: string | null
          status: Database["public"]["Enums"]["inventory_item_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          color?: string | null
          condition?: Database["public"]["Enums"]["inventory_condition"]
          created_at?: string
          id?: string
          inventory_number?: string | null
          name: string
          size?: string | null
          status?: Database["public"]["Enums"]["inventory_item_status"]
          updated_at?: string
        }
        Update: {
          category_id?: string | null
          color?: string | null
          condition?: Database["public"]["Enums"]["inventory_condition"]
          created_at?: string
          id?: string
          inventory_number?: string | null
          name?: string
          size?: string | null
          status?: Database["public"]["Enums"]["inventory_item_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_items_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "inventory_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_rental_items: {
        Row: {
          created_at: string
          id: string
          item_id: string
          notes: string | null
          rental_id: string
          return_condition:
            | Database["public"]["Enums"]["return_condition"]
            | null
          returned_at: string | null
          status: Database["public"]["Enums"]["rental_item_status"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          item_id: string
          notes?: string | null
          rental_id: string
          return_condition?:
            | Database["public"]["Enums"]["return_condition"]
            | null
          returned_at?: string | null
          status?: Database["public"]["Enums"]["rental_item_status"]
        }
        Update: {
          created_at?: string
          id?: string
          item_id?: string
          notes?: string | null
          rental_id?: string
          return_condition?:
            | Database["public"]["Enums"]["return_condition"]
            | null
          returned_at?: string | null
          status?: Database["public"]["Enums"]["rental_item_status"]
        }
        Relationships: [
          {
            foreignKeyName: "inventory_rental_items_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_rental_items_rental_id_fkey"
            columns: ["rental_id"]
            isOneToOne: false
            referencedRelation: "inventory_rentals"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_rentals: {
        Row: {
          created_at: string
          id: string
          instructor_id: string
          office_user_id: string
          rental_period_end: string | null
          rental_period_start: string
          status: Database["public"]["Enums"]["rental_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          instructor_id: string
          office_user_id: string
          rental_period_end?: string | null
          rental_period_start: string
          status?: Database["public"]["Enums"]["rental_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          instructor_id?: string
          office_user_id?: string
          rental_period_end?: string | null
          rental_period_start?: string
          status?: Database["public"]["Enums"]["rental_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_rentals_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          content_snapshot: Json | null
          created_at: string | null
          created_by: string | null
          currency: string | null
          customer_id: string | null
          discount: number | null
          due_date: string
          id: string
          invoice_date: string
          invoice_number: string
          is_legacy_payment: boolean
          issued_at: string | null
          paid_at: string | null
          payment_override_by: string | null
          payment_payload_version: string | null
          payment_presentation_type: string | null
          payment_profile_id: string | null
          payment_profile_overridden: boolean
          payment_profile_override_reason: string | null
          payment_reference: string | null
          payment_reference_type: string | null
          payment_routing_reason: string | null
          payment_snapshot: Json | null
          pdf_url: string | null
          qr_reference: string
          sent_at: string | null
          status: string | null
          subtotal: number
          ticket_id: string | null
          total: number
        }
        ComputedFields: never
        Insert: {
          content_snapshot?: Json | null
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          customer_id?: string | null
          discount?: number | null
          due_date: string
          id?: string
          invoice_date?: string
          invoice_number: string
          is_legacy_payment?: boolean
          issued_at?: string | null
          paid_at?: string | null
          payment_override_by?: string | null
          payment_payload_version?: string | null
          payment_presentation_type?: string | null
          payment_profile_id?: string | null
          payment_profile_overridden?: boolean
          payment_profile_override_reason?: string | null
          payment_reference?: string | null
          payment_reference_type?: string | null
          payment_routing_reason?: string | null
          payment_snapshot?: Json | null
          pdf_url?: string | null
          qr_reference: string
          sent_at?: string | null
          status?: string | null
          subtotal: number
          ticket_id?: string | null
          total: number
        }
        Update: {
          content_snapshot?: Json | null
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          customer_id?: string | null
          discount?: number | null
          due_date?: string
          id?: string
          invoice_date?: string
          invoice_number?: string
          is_legacy_payment?: boolean
          issued_at?: string | null
          paid_at?: string | null
          payment_override_by?: string | null
          payment_payload_version?: string | null
          payment_presentation_type?: string | null
          payment_profile_id?: string | null
          payment_profile_overridden?: boolean
          payment_profile_override_reason?: string | null
          payment_reference?: string | null
          payment_reference_type?: string | null
          payment_routing_reason?: string | null
          payment_snapshot?: Json | null
          pdf_url?: string | null
          qr_reference?: string
          sent_at?: string | null
          status?: string | null
          subtotal?: number
          ticket_id?: string | null
          total?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoices_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "invoices_payment_profile_id_fkey"
            columns: ["payment_profile_id"]
            isOneToOne: false
            referencedRelation: "payment_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "invoices_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      master_bookings: {
        Row: {
          created_at: string
          date: string
          end_time: string
          id: string
          instructor_id: string
          start_time: string
          total_participants: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          end_time: string
          id?: string
          instructor_id: string
          start_time: string
          total_participants?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          date?: string
          end_time?: string
          id?: string
          instructor_id?: string
          start_time?: string
          total_participants?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "master_bookings_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_preferences: {
        Row: {
          created_at: string | null
          email_frequency: string | null
          id: string
          preferences: Json | null
          quiet_hours_end: string | null
          quiet_hours_start: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email_frequency?: string | null
          id?: string
          preferences?: Json | null
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          email_frequency?: string | null
          id?: string
          preferences?: Json | null
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      notification_queue: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          notification_type: string
          payload: NonNullable<Json>
          recipient_email: string | null
          recipient_id: string | null
          recipient_phone: string | null
          recipient_type: string
          sent_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          notification_type: string
          payload: NonNullable<Json>
          recipient_email?: string | null
          recipient_id?: string | null
          recipient_phone?: string | null
          recipient_type: string
          sent_at?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          notification_type?: string
          payload?: NonNullable<Json>
          recipient_email?: string | null
          recipient_id?: string | null
          recipient_phone?: string | null
          recipient_type?: string
          sent_at?: string | null
          status?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          action_url: string | null
          created_at: string | null
          id: string
          is_read: boolean | null
          message: string | null
          read_at: string | null
          reference_id: string | null
          reference_type: string | null
          title: string
          type: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action_url?: string | null
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          message?: string | null
          read_at?: string | null
          reference_id?: string | null
          reference_type?: string | null
          title: string
          type: string
          user_id?: string | null
        }
        Update: {
          action_url?: string | null
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          message?: string | null
          read_at?: string | null
          reference_id?: string | null
          reference_type?: string | null
          title?: string
          type?: string
          user_id?: string | null
        }
        Relationships: []
      }
      office_booking_confirmation_intents: {
        Row: {
          created_at: string
          created_by: string
          requested: boolean
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          requested: boolean
          ticket_id: string
        }
        Update: {
          created_at?: string
          created_by?: string
          requested?: boolean
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "office_booking_confirmation_intents_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: true
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "office_booking_confirmation_intents_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: true
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      office_hour_blocks: {
        Row: {
          created_at: string | null
          created_by: string | null
          date: string
          id: string
          instructor_id: string
          note: string | null
          time_end: string
          time_start: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          date: string
          id?: string
          instructor_id: string
          note?: string | null
          time_end: string
          time_start: string
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          date?: string
          id?: string
          instructor_id?: string
          note?: string | null
          time_end?: string
          time_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "office_hour_blocks_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      office_shift_assignments: {
        Row: {
          created_at: string | null
          id: string
          instance_id: string
          instructor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          instance_id: string
          instructor_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          instance_id?: string
          instructor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "office_shift_assignments_instance_id_fkey"
            columns: ["instance_id"]
            isOneToOne: false
            referencedRelation: "group_course_instances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "office_shift_assignments_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      participant_level_history: {
        Row: {
          assessed_at: string | null
          assessed_by: string | null
          created_at: string | null
          discipline: string
          id: string
          notes: string | null
          participant_id: string
          season: string
          skill_level_id: string
          source: string | null
        }
        ComputedFields: never
        Insert: {
          assessed_at?: string | null
          assessed_by?: string | null
          created_at?: string | null
          discipline: string
          id?: string
          notes?: string | null
          participant_id: string
          season: string
          skill_level_id: string
          source?: string | null
        }
        Update: {
          assessed_at?: string | null
          assessed_by?: string | null
          created_at?: string | null
          discipline?: string
          id?: string
          notes?: string | null
          participant_id?: string
          season?: string
          skill_level_id?: string
          source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "participant_level_history_assessed_by_fkey"
            columns: ["assessed_by"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "participant_level_history_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "customer_participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "participant_level_history_skill_level_id_fkey"
            columns: ["skill_level_id"]
            isOneToOne: false
            referencedRelation: "skill_levels"
            referencedColumns: ["id"]
          },
        ]
      }
      participant_transfer_requests: {
        Row: {
          created_at: string
          id: string
          participant_id: string
          requesting_instructor_id: string
          source_group_id: string
          status: string
          target_group_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          participant_id: string
          requesting_instructor_id: string
          source_group_id: string
          status?: string
          target_group_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          participant_id?: string
          requesting_instructor_id?: string
          source_group_id?: string
          status?: string
          target_group_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "participant_transfer_requests_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "customer_participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "participant_transfer_requests_requesting_instructor_id_fkey"
            columns: ["requesting_instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "participant_transfer_requests_source_group_id_fkey"
            columns: ["source_group_id"]
            isOneToOne: false
            referencedRelation: "group_course_instances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "participant_transfer_requests_target_group_id_fkey"
            columns: ["target_group_id"]
            isOneToOne: false
            referencedRelation: "group_course_instances"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_profiles: {
        Row: {
          account_holder: string
          account_holder_city: string
          account_holder_country: string
          account_holder_house_number: string | null
          account_holder_street: string | null
          account_holder_zip: string
          account_type: string
          bank_name: string | null
          bic_swift: string | null
          country_scope: string
          created_at: string
          created_by: string | null
          currency: string
          iban: string
          id: string
          is_active: boolean
          is_archived: boolean
          is_default: boolean
          name: string
          presentation_type: string
          reference_type: string
          updated_at: string
          updated_by: string | null
          valid_from: string | null
          valid_until: string | null
          validated_at: string | null
          validated_by: string | null
          validation_notes: string | null
          validation_status: string
        }
        ComputedFields: never
        Insert: {
          account_holder: string
          account_holder_city: string
          account_holder_country: string
          account_holder_house_number?: string | null
          account_holder_street?: string | null
          account_holder_zip: string
          account_type?: string
          bank_name?: string | null
          bic_swift?: string | null
          country_scope: string
          created_at?: string
          created_by?: string | null
          currency: string
          iban: string
          id?: string
          is_active?: boolean
          is_archived?: boolean
          is_default?: boolean
          name: string
          presentation_type: string
          reference_type: string
          updated_at?: string
          updated_by?: string | null
          valid_from?: string | null
          valid_until?: string | null
          validated_at?: string | null
          validated_by?: string | null
          validation_notes?: string | null
          validation_status?: string
        }
        Update: {
          account_holder?: string
          account_holder_city?: string
          account_holder_country?: string
          account_holder_house_number?: string | null
          account_holder_street?: string | null
          account_holder_zip?: string
          account_type?: string
          bank_name?: string | null
          bic_swift?: string | null
          country_scope?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          iban?: string
          id?: string
          is_active?: boolean
          is_archived?: boolean
          is_default?: boolean
          name?: string
          presentation_type?: string
          reference_type?: string
          updated_at?: string
          updated_by?: string | null
          valid_from?: string | null
          valid_until?: string | null
          validated_at?: string | null
          validated_by?: string | null
          validation_notes?: string | null
          validation_status?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          id: string
          notes: string | null
          payment_date: string
          payment_method: string
          reference: string | null
          status: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          payment_date?: string
          payment_method: string
          reference?: string | null
          status?: string
          ticket_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          payment_date?: string
          payment_method?: string
          reference?: string | null
          status?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "payments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      pricing_rules: {
        Row: {
          applies_to_products: string[] | null
          created_at: string | null
          description: string | null
          discount_type: string
          discount_value: number
          id: string
          is_active: boolean | null
          min_days: number | null
          min_quantity: number | null
          name: string
          partner_name: string | null
          promo_code: string | null
          sort_order: number | null
          type: string
          updated_at: string | null
          valid_from: string | null
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          applies_to_products?: string[] | null
          created_at?: string | null
          description?: string | null
          discount_type: string
          discount_value: number
          id?: string
          is_active?: boolean | null
          min_days?: number | null
          min_quantity?: number | null
          name: string
          partner_name?: string | null
          promo_code?: string | null
          sort_order?: number | null
          type: string
          updated_at?: string | null
          valid_from?: string | null
          valid_until?: string | null
        }
        Update: {
          applies_to_products?: string[] | null
          created_at?: string | null
          description?: string | null
          discount_type?: string
          discount_value?: number
          id?: string
          is_active?: boolean | null
          min_days?: number | null
          min_quantity?: number | null
          name?: string
          partner_name?: string | null
          promo_code?: string | null
          sort_order?: number | null
          type?: string
          updated_at?: string | null
          valid_from?: string | null
          valid_until?: string | null
        }
        Relationships: []
      }
      private_appointment_backfill_log: {
        Row: {
          action: string
          created_at: string
          id: string
          old_appointment_id: string | null
          old_ticket_total: number | null
          old_unit_price: number | null
          run_id: string
          ticket_id: string
          ticket_item_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          old_appointment_id?: string | null
          old_ticket_total?: number | null
          old_unit_price?: number | null
          run_id: string
          ticket_id: string
          ticket_item_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          old_appointment_id?: string | null
          old_ticket_total?: number | null
          old_unit_price?: number | null
          run_id?: string
          ticket_id?: string
          ticket_item_id?: string | null
        }
        Relationships: []
      }
      private_appointment_participants: {
        Row: {
          appointment_id: string
          attendance: string | null
          attendance_at: string | null
          attendance_by: string | null
          created_at: string
          id: string
          participant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          appointment_id: string
          attendance?: string | null
          attendance_at?: string | null
          attendance_by?: string | null
          created_at?: string
          id?: string
          participant_id: string
          updated_at?: string
        }
        Update: {
          appointment_id?: string
          attendance?: string | null
          attendance_at?: string | null
          attendance_by?: string | null
          created_at?: string
          id?: string
          participant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "private_appointment_participants_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "private_appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "private_appointment_participants_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "customer_participants"
            referencedColumns: ["id"]
          },
        ]
      }
      private_appointment_pricing: {
        Row: {
          appointment_id: string
          created_at: string
          discount_amount: number
          discount_percent: number
          discount_reason: string | null
          discount_rule_revision: number
          discount_source: string
          eligible_persons: number
          gross_price: number
          participant_ids: string[]
          persons: number
          priced_date: string
          priced_time_end: string
          priced_time_start: string
          product_id: string
          tariff_revision: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          appointment_id: string
          created_at?: string
          discount_amount: number
          discount_percent: number
          discount_reason?: string | null
          discount_rule_revision: number
          discount_source: string
          eligible_persons: number
          gross_price: number
          participant_ids: string[]
          persons: number
          priced_date: string
          priced_time_end: string
          priced_time_start: string
          product_id: string
          tariff_revision: number
          updated_at?: string
        }
        Update: {
          appointment_id?: string
          created_at?: string
          discount_amount?: number
          discount_percent?: number
          discount_reason?: string | null
          discount_rule_revision?: number
          discount_source?: string
          eligible_persons?: number
          gross_price?: number
          participant_ids?: string[]
          persons?: number
          priced_date?: string
          priced_time_end?: string
          priced_time_start?: string
          product_id?: string
          tariff_revision?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "private_appointment_pricing_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: true
            referencedRelation: "private_appointments"
            referencedColumns: ["id"]
          },
        ]
      }
      private_appointment_submissions: {
        Row: {
          created_at: string
          submission_key: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          submission_key: string
          ticket_id: string
        }
        Update: {
          created_at?: string
          submission_key?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "private_appointment_submissions_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "private_appointment_submissions_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      private_appointments: {
        Row: {
          confirmed_at: string | null
          confirmed_by: string | null
          created_at: string
          date: string
          id: string
          instructor_confirmation: string | null
          instructor_id: string | null
          meeting_point: string | null
          period_group_id: string | null
          price: number | null
          status: string
          submission_key: string | null
          ticket_id: string
          time_end: string
          time_start: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          date: string
          id?: string
          instructor_confirmation?: string | null
          instructor_id?: string | null
          meeting_point?: string | null
          period_group_id?: string | null
          price?: number | null
          status?: string
          submission_key?: string | null
          ticket_id: string
          time_end: string
          time_start: string
          updated_at?: string
        }
        Update: {
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          date?: string
          id?: string
          instructor_confirmation?: string | null
          instructor_id?: string | null
          meeting_point?: string | null
          period_group_id?: string | null
          price?: number | null
          status?: string
          submission_key?: string | null
          ticket_id?: string
          time_end?: string
          time_start?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "private_appointments_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "private_appointments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "private_appointments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      private_lesson_discount_rule: {
        Row: {
          id: boolean
          percent: number
          provenance: string
          revision: number
          scope: string
          shared_allocation: string
          threshold_minutes: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          percent: number
          provenance: string
          revision?: number
          scope?: string
          shared_allocation?: string
          threshold_minutes: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: boolean
          percent?: number
          provenance?: string
          revision?: number
          scope?: string
          shared_allocation?: string
          threshold_minutes?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      private_lesson_rates: {
        Row: {
          additional_person_rate: number | null
          created_at: string | null
          end_time: string
          id: string
          is_peak: boolean | null
          rate_per_hour: number
          start_time: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          additional_person_rate?: number | null
          created_at?: string | null
          end_time: string
          id?: string
          is_peak?: boolean | null
          rate_per_hour: number
          start_time: string
          updated_at?: string | null
        }
        Update: {
          additional_person_rate?: number | null
          created_at?: string | null
          end_time?: string
          id?: string
          is_peak?: boolean | null
          rate_per_hour?: number
          start_time?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      private_tariff_required_coverage: {
        Row: {
          max_block_minutes: number | null
          office_only: boolean
          provenance: string
          rule_kind: string
          window_end: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          max_block_minutes?: number | null
          office_only: boolean
          provenance: string
          rule_kind: string
          window_end: string
          window_start: string
        }
        Update: {
          max_block_minutes?: number | null
          office_only?: boolean
          provenance?: string
          rule_kind?: string
          window_end?: string
          window_start?: string
        }
        Relationships: []
      }
      product_deletion_log: {
        Row: {
          deleted_at: string
          deleted_by: string
          id: string
          product_id: string
          product_name: string
          snapshot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          deleted_at?: string
          deleted_by: string
          id?: string
          product_id: string
          product_name: string
          snapshot: NonNullable<Json>
        }
        Update: {
          deleted_at?: string
          deleted_by?: string
          id?: string
          product_id?: string
          product_name?: string
          snapshot?: NonNullable<Json>
        }
        Relationships: []
      }
      product_price_tiers: {
        Row: {
          created_at: string | null
          cumulative_price: number
          day_count: number
          id: string
          product_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          cumulative_price: number
          day_count: number
          id?: string
          product_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          cumulative_price?: number
          day_count?: number
          id?: string
          product_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_price_tiers_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_private_tariff_revisions: {
        Row: {
          product_id: string
          revision: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          product_id: string
          revision: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          product_id?: string
          revision?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_private_tariff_revisions_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: true
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_private_tariff_rules: {
        Row: {
          extra_person_chf: number
          id: string
          max_block_minutes: number | null
          max_persons: number
          office_only: boolean
          price_chf: number
          product_id: string
          provenance: string
          rule_kind: string
          updated_at: string
          updated_by: string | null
          window_end: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          extra_person_chf: number
          id?: string
          max_block_minutes?: number | null
          max_persons: number
          office_only?: boolean
          price_chf: number
          product_id: string
          provenance: string
          rule_kind: string
          updated_at?: string
          updated_by?: string | null
          window_end: string
          window_start: string
        }
        Update: {
          extra_person_chf?: number
          id?: string
          max_block_minutes?: number | null
          max_persons?: number
          office_only?: boolean
          price_chf?: number
          product_id?: string
          provenance?: string
          rule_kind?: string
          updated_at?: string
          updated_by?: string | null
          window_end?: string
          window_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_private_tariff_rules_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_public_offerings: {
        Row: {
          dates: string[]
          display_schedule_text: string | null
          product_id: string
          schedule_kind: string
          series: NonNullable<Json>
          time_blocks: NonNullable<Json>
          updated_at: string
          updated_by: string
          weekdays: number[]
        }
        ComputedFields: never
        Insert: {
          dates?: string[]
          display_schedule_text?: string | null
          product_id: string
          schedule_kind: string
          series?: NonNullable<Json>
          time_blocks?: NonNullable<Json>
          updated_at?: string
          updated_by: string
          weekdays?: number[]
        }
        Update: {
          dates?: string[]
          display_schedule_text?: string | null
          product_id?: string
          schedule_kind?: string
          series?: NonNullable<Json>
          time_blocks?: NonNullable<Json>
          updated_at?: string
          updated_by?: string
          weekdays?: number[]
        }
        Relationships: [
          {
            foreignKeyName: "product_public_offerings_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: true
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          audience: string | null
          created_at: string
          currency: string | null
          description: string | null
          discipline: string | null
          duration_minutes: number | null
          id: string
          is_active: boolean | null
          is_training_product: boolean | null
          max_age: number | null
          min_age: number | null
          name: string
          price: number
          pricing_type: string | null
          reporting_category: string | null
          season_id: string
          show_on_website: boolean
          sort_order: number | null
          type: string
          vat_rate: number | null
        }
        ComputedFields: never
        Insert: {
          audience?: string | null
          created_at?: string
          currency?: string | null
          description?: string | null
          discipline?: string | null
          duration_minutes?: number | null
          id?: string
          is_active?: boolean | null
          is_training_product?: boolean | null
          max_age?: number | null
          min_age?: number | null
          name: string
          price: number
          pricing_type?: string | null
          reporting_category?: string | null
          season_id: string
          show_on_website?: boolean
          sort_order?: number | null
          type: string
          vat_rate?: number | null
        }
        Update: {
          audience?: string | null
          created_at?: string
          currency?: string | null
          description?: string | null
          discipline?: string | null
          duration_minutes?: number | null
          id?: string
          is_active?: boolean | null
          is_training_product?: boolean | null
          max_age?: number | null
          min_age?: number | null
          name?: string
          price?: number
          pricing_type?: string | null
          reporting_category?: string | null
          season_id?: string
          show_on_website?: boolean
          sort_order?: number | null
          type?: string
          vat_rate?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "products_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      public_private_tariff_display: {
        Row: {
          base_persons: number
          discount_percent: number
          discount_scope: string
          discount_threshold: number
          discount_unit: string
          product_id: string
          revision: number
          season_id: string
          source_date: string
          source_note: string
          updated_at: string
          updated_by: string
          verified_at: string | null
          verified_by: string | null
          windows: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          base_persons?: number
          discount_percent: number
          discount_scope?: string
          discount_threshold: number
          discount_unit: string
          product_id: string
          revision?: number
          season_id: string
          source_date: string
          source_note: string
          updated_at?: string
          updated_by: string
          verified_at?: string | null
          verified_by?: string | null
          windows: NonNullable<Json>
        }
        Update: {
          base_persons?: number
          discount_percent?: number
          discount_scope?: string
          discount_threshold?: number
          discount_unit?: string
          product_id?: string
          revision?: number
          season_id?: string
          source_date?: string
          source_note?: string
          updated_at?: string
          updated_by?: string
          verified_at?: string | null
          verified_by?: string | null
          windows?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "public_private_tariff_display_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "public_private_tariff_display_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      refund_requests: {
        Row: {
          account_holder: string | null
          amount: number
          cancellation_id: string | null
          created_at: string | null
          credit_id: string
          customer_id: string
          iban: string | null
          id: string
          notes: string | null
          processed_at: string | null
          processed_by: string | null
          refund_method: string
          status: string | null
        }
        ComputedFields: never
        Insert: {
          account_holder?: string | null
          amount: number
          cancellation_id?: string | null
          created_at?: string | null
          credit_id: string
          customer_id: string
          iban?: string | null
          id?: string
          notes?: string | null
          processed_at?: string | null
          processed_by?: string | null
          refund_method: string
          status?: string | null
        }
        Update: {
          account_holder?: string | null
          amount?: number
          cancellation_id?: string | null
          created_at?: string | null
          credit_id?: string
          customer_id?: string
          iban?: string | null
          id?: string
          notes?: string | null
          processed_at?: string | null
          processed_by?: string | null
          refund_method?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "refund_requests_cancellation_id_fkey"
            columns: ["cancellation_id"]
            isOneToOne: false
            referencedRelation: "booking_cancellations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "refund_requests_credit_id_fkey"
            columns: ["credit_id"]
            isOneToOne: false
            referencedRelation: "customer_credits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "refund_requests_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "refund_requests_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["customer_id"]
          },
        ]
      }
      school_settings: {
        Row: {
          account_holder: string | null
          bank_name: string | null
          bic: string | null
          city: string | null
          country: string | null
          created_at: string | null
          email: string | null
          house_number: string | null
          iban: string | null
          id: string
          lesson_times: Json | null
          logo_url: string | null
          name: string
          office_hours: Json | null
          phone: string | null
          school_tariff: Json | null
          slogan: string | null
          street: string | null
          updated_at: string | null
          vat_number: string | null
          website: string | null
          zip: string | null
        }
        ComputedFields: never
        Insert: {
          account_holder?: string | null
          bank_name?: string | null
          bic?: string | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          email?: string | null
          house_number?: string | null
          iban?: string | null
          id?: string
          lesson_times?: Json | null
          logo_url?: string | null
          name?: string
          office_hours?: Json | null
          phone?: string | null
          school_tariff?: Json | null
          slogan?: string | null
          street?: string | null
          updated_at?: string | null
          vat_number?: string | null
          website?: string | null
          zip?: string | null
        }
        Update: {
          account_holder?: string | null
          bank_name?: string | null
          bic?: string | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          email?: string | null
          house_number?: string | null
          iban?: string | null
          id?: string
          lesson_times?: Json | null
          logo_url?: string | null
          name?: string
          office_hours?: Json | null
          phone?: string | null
          school_tariff?: Json | null
          slogan?: string | null
          street?: string | null
          updated_at?: string | null
          vat_number?: string | null
          website?: string | null
          zip?: string | null
        }
        Relationships: []
      }
      seasons: {
        Row: {
          created_at: string | null
          end_date: string
          id: string
          is_current: boolean | null
          name: string
          start_date: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          end_date: string
          id?: string
          is_current?: boolean | null
          name: string
          start_date: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          end_date?: string
          id?: string
          is_current?: boolean | null
          name?: string
          start_date?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      shop_article_variants: {
        Row: {
          article_id: string
          created_at: string
          id: string
          name: string
          price: number | null
          sku: string
          stock_quantity: number
        }
        ComputedFields: never
        Insert: {
          article_id: string
          created_at?: string
          id?: string
          name: string
          price?: number | null
          sku: string
          stock_quantity?: number
        }
        Update: {
          article_id?: string
          created_at?: string
          id?: string
          name?: string
          price?: number | null
          sku?: string
          stock_quantity?: number
        }
        Relationships: [
          {
            foreignKeyName: "shop_article_variants_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "shop_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      shop_articles: {
        Row: {
          category: string
          cost_price: number | null
          created_at: string
          description: string | null
          has_variants: boolean
          id: string
          image_url: string | null
          is_popular: boolean
          min_stock: number
          name: string
          price: number
          sku: string
          status: string
          stock_quantity: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          cost_price?: number | null
          created_at?: string
          description?: string | null
          has_variants?: boolean
          id?: string
          image_url?: string | null
          is_popular?: boolean
          min_stock?: number
          name: string
          price: number
          sku: string
          status?: string
          stock_quantity?: number
          updated_at?: string
        }
        Update: {
          category?: string
          cost_price?: number | null
          created_at?: string
          description?: string | null
          has_variants?: boolean
          id?: string
          image_url?: string | null
          is_popular?: boolean
          min_stock?: number
          name?: string
          price?: number
          sku?: string
          status?: string
          stock_quantity?: number
          updated_at?: string
        }
        Relationships: []
      }
      shop_stock_movements: {
        Row: {
          article_id: string
          created_at: string
          created_by: string | null
          id: string
          quantity: number
          reason: string | null
          reference_id: string | null
          type: string
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          article_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          quantity: number
          reason?: string | null
          reference_id?: string | null
          type: string
          variant_id?: string | null
        }
        Update: {
          article_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          quantity?: number
          reason?: string | null
          reference_id?: string | null
          type?: string
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shop_stock_movements_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "shop_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shop_stock_movements_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "shop_article_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      shop_transaction_items: {
        Row: {
          article_id: string
          created_at: string
          id: string
          quantity: number
          total_price: number
          transaction_id: string
          unit_price: number
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          article_id: string
          created_at?: string
          id?: string
          quantity?: number
          total_price: number
          transaction_id: string
          unit_price: number
          variant_id?: string | null
        }
        Update: {
          article_id?: string
          created_at?: string
          id?: string
          quantity?: number
          total_price?: number
          transaction_id?: string
          unit_price?: number
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shop_transaction_items_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "shop_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shop_transaction_items_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "shop_transactions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shop_transaction_items_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "shop_article_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      shop_transactions: {
        Row: {
          created_at: string
          created_by: string | null
          date: string
          discount_amount: number
          discount_percent: number | null
          discount_reason: string | null
          id: string
          linked_ticket_id: string | null
          payment_method: string
          subtotal: number
          total: number
          transaction_number: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          date?: string
          discount_amount?: number
          discount_percent?: number | null
          discount_reason?: string | null
          id?: string
          linked_ticket_id?: string | null
          payment_method: string
          subtotal?: number
          total?: number
          transaction_number: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          date?: string
          discount_amount?: number
          discount_percent?: number | null
          discount_reason?: string | null
          id?: string
          linked_ticket_id?: string | null
          payment_method?: string
          subtotal?: number
          total?: number
          transaction_number?: string
        }
        Relationships: [
          {
            foreignKeyName: "shop_transactions_linked_ticket_id_fkey"
            columns: ["linked_ticket_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "shop_transactions_linked_ticket_id_fkey"
            columns: ["linked_ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      skill_levels: {
        Row: {
          color: string | null
          created_at: string | null
          description: string | null
          discipline: string
          id: string
          is_active: boolean | null
          max_age: number | null
          min_age: number | null
          name: string
          next_level_id: string | null
          short_description: string | null
          sort_order: number
          target_group: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string | null
          description?: string | null
          discipline: string
          id: string
          is_active?: boolean | null
          max_age?: number | null
          min_age?: number | null
          name: string
          next_level_id?: string | null
          short_description?: string | null
          sort_order: number
          target_group: string
        }
        Update: {
          color?: string | null
          created_at?: string | null
          description?: string | null
          discipline?: string
          id?: string
          is_active?: boolean | null
          max_age?: number | null
          min_age?: number | null
          name?: string
          next_level_id?: string | null
          short_description?: string | null
          sort_order?: number
          target_group?: string
        }
        Relationships: [
          {
            foreignKeyName: "skill_levels_next_level_id_fkey"
            columns: ["next_level_id"]
            isOneToOne: false
            referencedRelation: "skill_levels"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_comments: {
        Row: {
          comment_type: string
          content: string
          created_at: string
          created_by_name: string
          created_by_user_id: string
          id: string
          ticket_id: string
          ticket_item_id: string | null
        }
        ComputedFields: never
        Insert: {
          comment_type: string
          content: string
          created_at?: string
          created_by_name: string
          created_by_user_id: string
          id?: string
          ticket_id: string
          ticket_item_id?: string | null
        }
        Update: {
          comment_type?: string
          content?: string
          created_at?: string
          created_by_name?: string
          created_by_user_id?: string
          id?: string
          ticket_id?: string
          ticket_item_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ticket_comments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "ticket_comments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_comments_ticket_item_id_fkey"
            columns: ["ticket_item_id"]
            isOneToOne: false
            referencedRelation: "ticket_items"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_history: {
        Row: {
          created_at: string
          created_by_user_id: string | null
          details: Json | null
          event_type: string
          id: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by_user_id?: string | null
          details?: Json | null
          event_type: string
          id?: string
          ticket_id: string
        }
        Update: {
          created_at?: string
          created_by_user_id?: string | null
          details?: Json | null
          event_type?: string
          id?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_history_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "ticket_history_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_item_overrides: {
        Row: {
          created_at: string
          end_time: string | null
          id: string
          instructor_id: string | null
          override_date: string
          price_adjustment: number | null
          start_time: string | null
          ticket_item_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_time?: string | null
          id?: string
          instructor_id?: string | null
          override_date: string
          price_adjustment?: number | null
          start_time?: string | null
          ticket_item_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          end_time?: string | null
          id?: string
          instructor_id?: string | null
          override_date?: string
          price_adjustment?: number | null
          start_time?: string | null
          ticket_item_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_item_overrides_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_item_overrides_ticket_item_id_fkey"
            columns: ["ticket_item_id"]
            isOneToOne: false
            referencedRelation: "ticket_items"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_item_period_metadata: {
        Row: {
          base_instructor_id: string | null
          base_time_end: string
          base_time_start: string
          created_at: string | null
          end_date: string
          id: string
          period_group_id: string
          start_date: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          base_instructor_id?: string | null
          base_time_end: string
          base_time_start: string
          created_at?: string | null
          end_date: string
          id?: string
          period_group_id: string
          start_date: string
          updated_at?: string | null
        }
        Update: {
          base_instructor_id?: string | null
          base_time_end?: string
          base_time_start?: string
          created_at?: string | null
          end_date?: string
          id?: string
          period_group_id?: string
          start_date?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ticket_item_period_metadata_base_instructor_id_fkey"
            columns: ["base_instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_items: {
        Row: {
          actual_duration_minutes: number | null
          appointment_id: string | null
          confirmation_reset_at: string | null
          confirmation_reset_reason: string | null
          created_at: string
          custom_end_time: string | null
          custom_start_time: string | null
          date: string
          discount_percent: number | null
          discount_reason: string | null
          end_date: string | null
          group_name: string | null
          group_participant_count: number | null
          id: string
          instructor_confirmation: string | null
          instructor_confirmed_at: string | null
          instructor_decline_reason: string | null
          instructor_declined_at: string | null
          instructor_id: string | null
          instructor_notes: string | null
          internal_notes: string | null
          is_period_override: boolean | null
          is_vegetarian: boolean | null
          item_type: string | null
          line_total: number | null
          meeting_point: string | null
          participant_id: string | null
          period_group_id: string | null
          product_id: string
          quantity: number | null
          skill_level: string | null
          status: string | null
          ticket_id: string
          time_end: string | null
          time_start: string | null
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          actual_duration_minutes?: number | null
          appointment_id?: string | null
          confirmation_reset_at?: string | null
          confirmation_reset_reason?: string | null
          created_at?: string
          custom_end_time?: string | null
          custom_start_time?: string | null
          date: string
          discount_percent?: number | null
          discount_reason?: string | null
          end_date?: string | null
          group_name?: string | null
          group_participant_count?: number | null
          id?: string
          instructor_confirmation?: string | null
          instructor_confirmed_at?: string | null
          instructor_decline_reason?: string | null
          instructor_declined_at?: string | null
          instructor_id?: string | null
          instructor_notes?: string | null
          internal_notes?: string | null
          is_period_override?: boolean | null
          is_vegetarian?: boolean | null
          item_type?: string | null
          line_total?: never
          meeting_point?: string | null
          participant_id?: string | null
          period_group_id?: string | null
          product_id: string
          quantity?: number | null
          skill_level?: string | null
          status?: string | null
          ticket_id: string
          time_end?: string | null
          time_start?: string | null
          unit_price: number
        }
        Update: {
          actual_duration_minutes?: number | null
          appointment_id?: string | null
          confirmation_reset_at?: string | null
          confirmation_reset_reason?: string | null
          created_at?: string
          custom_end_time?: string | null
          custom_start_time?: string | null
          date?: string
          discount_percent?: number | null
          discount_reason?: string | null
          end_date?: string | null
          group_name?: string | null
          group_participant_count?: number | null
          id?: string
          instructor_confirmation?: string | null
          instructor_confirmed_at?: string | null
          instructor_decline_reason?: string | null
          instructor_declined_at?: string | null
          instructor_id?: string | null
          instructor_notes?: string | null
          internal_notes?: string | null
          is_period_override?: boolean | null
          is_vegetarian?: boolean | null
          item_type?: string | null
          line_total?: never
          meeting_point?: string | null
          participant_id?: string | null
          period_group_id?: string | null
          product_id?: string
          quantity?: number | null
          skill_level?: string | null
          status?: string | null
          ticket_id?: string
          time_end?: string | null
          time_start?: string | null
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "ticket_items_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "private_appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_items_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_items_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "customer_participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_items_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "ticket_items_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_number_counters: {
        Row: {
          created_at: string
          last_number: number
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          last_number?: number
          updated_at?: string
          year: number
        }
        Update: {
          created_at?: string
          last_number?: number
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      tickets: {
        Row: {
          billing_partner_id: string | null
          camp_end_date: string | null
          camp_start_date: string | null
          created_at: string
          created_by: string | null
          customer_id: string | null
          finalized_at: string | null
          id: string
          internal_notes: string | null
          is_initiator: boolean
          master_booking_id: string | null
          notes: string | null
          notes_for_instructors: string | null
          paid_amount: number | null
          participant_count: number | null
          payment_due_date: string | null
          payment_method: string | null
          reservation_expires_at: string | null
          reservation_token: string | null
          season_id: string | null
          share_participant_count: number | null
          skip_documents: boolean | null
          source: string
          status: string | null
          ticket_number: string
          ticket_type: string | null
          total_amount: number | null
          total_participants: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billing_partner_id?: string | null
          camp_end_date?: string | null
          camp_start_date?: string | null
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          finalized_at?: string | null
          id?: string
          internal_notes?: string | null
          is_initiator?: boolean
          master_booking_id?: string | null
          notes?: string | null
          notes_for_instructors?: string | null
          paid_amount?: number | null
          participant_count?: number | null
          payment_due_date?: string | null
          payment_method?: string | null
          reservation_expires_at?: string | null
          reservation_token?: string | null
          season_id?: string | null
          share_participant_count?: number | null
          skip_documents?: boolean | null
          source?: string
          status?: string | null
          ticket_number: string
          ticket_type?: string | null
          total_amount?: number | null
          total_participants?: number | null
          updated_at?: string
        }
        Update: {
          billing_partner_id?: string | null
          camp_end_date?: string | null
          camp_start_date?: string | null
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          finalized_at?: string | null
          id?: string
          internal_notes?: string | null
          is_initiator?: boolean
          master_booking_id?: string | null
          notes?: string | null
          notes_for_instructors?: string | null
          paid_amount?: number | null
          participant_count?: number | null
          payment_due_date?: string | null
          payment_method?: string | null
          reservation_expires_at?: string | null
          reservation_token?: string | null
          season_id?: string | null
          share_participant_count?: number | null
          skip_documents?: boolean | null
          source?: string
          status?: string | null
          ticket_number?: string
          ticket_type?: string | null
          total_amount?: number | null
          total_participants?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tickets_billing_partner_id_fkey"
            columns: ["billing_partner_id"]
            isOneToOne: false
            referencedRelation: "billing_partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "tickets_master_booking_id_fkey"
            columns: ["master_booking_id"]
            isOneToOne: false
            referencedRelation: "master_bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      training_course_dates: {
        Row: {
          created_at: string | null
          date: string
          id: string
          instructor_id: string | null
          is_cancelled: boolean | null
          notes: string | null
          training_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          date: string
          id?: string
          instructor_id?: string | null
          is_cancelled?: boolean | null
          notes?: string | null
          training_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          date?: string
          id?: string
          instructor_id?: string | null
          is_cancelled?: boolean | null
          notes?: string | null
          training_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "training_course_dates_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_course_dates_training_id_fkey"
            columns: ["training_id"]
            isOneToOne: false
            referencedRelation: "group_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      training_groups: {
        Row: {
          assistant_instructor_id: string | null
          course_id: string
          created_at: string | null
          custom_name: string | null
          group_number: number | null
          id: string
          instructor_id: string | null
          merged_into_group_id: string | null
          notes: string | null
          status: string | null
          updated_at: string | null
          week_start: string
        }
        ComputedFields: never
        Insert: {
          assistant_instructor_id?: string | null
          course_id: string
          created_at?: string | null
          custom_name?: string | null
          group_number?: number | null
          id?: string
          instructor_id?: string | null
          merged_into_group_id?: string | null
          notes?: string | null
          status?: string | null
          updated_at?: string | null
          week_start: string
        }
        Update: {
          assistant_instructor_id?: string | null
          course_id?: string
          created_at?: string | null
          custom_name?: string | null
          group_number?: number | null
          id?: string
          instructor_id?: string | null
          merged_into_group_id?: string | null
          notes?: string | null
          status?: string | null
          updated_at?: string | null
          week_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_groups_assistant_instructor_id_fkey"
            columns: ["assistant_instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_groups_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "group_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_groups_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_groups_merged_into_group_id_fkey"
            columns: ["merged_into_group_id"]
            isOneToOne: false
            referencedRelation: "training_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      training_participants: {
        Row: {
          attended_at: string | null
          confirmed_at: string | null
          created_at: string
          id: string
          instructor_id: string
          notes: string | null
          status: string | null
          training_id: string
        }
        ComputedFields: never
        Insert: {
          attended_at?: string | null
          confirmed_at?: string | null
          created_at?: string
          id?: string
          instructor_id: string
          notes?: string | null
          status?: string | null
          training_id: string
        }
        Update: {
          attended_at?: string | null
          confirmed_at?: string | null
          created_at?: string
          id?: string
          instructor_id?: string
          notes?: string | null
          status?: string | null
          training_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_participants_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_participants_training_id_fkey"
            columns: ["training_id"]
            isOneToOne: false
            referencedRelation: "trainings"
            referencedColumns: ["id"]
          },
        ]
      }
      trainings: {
        Row: {
          created_at: string
          date: string
          description: string | null
          id: string
          is_internal: boolean | null
          is_mandatory: boolean | null
          lead_instructor_id: string | null
          location: string | null
          max_participants: number | null
          name: string
          notes: string | null
          status: string | null
          time_end: string
          time_start: string
          training_type: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          description?: string | null
          id?: string
          is_internal?: boolean | null
          is_mandatory?: boolean | null
          lead_instructor_id?: string | null
          location?: string | null
          max_participants?: number | null
          name: string
          notes?: string | null
          status?: string | null
          time_end: string
          time_start: string
          training_type?: string | null
        }
        Update: {
          created_at?: string
          date?: string
          description?: string | null
          id?: string
          is_internal?: boolean | null
          is_mandatory?: boolean | null
          lead_instructor_id?: string | null
          location?: string | null
          max_participants?: number | null
          name?: string
          notes?: string | null
          status?: string | null
          time_end?: string
          time_start?: string
          training_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "trainings_lead_instructor_id_fkey"
            columns: ["lead_instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      voucher_redemptions: {
        Row: {
          amount: number
          balance_after: number
          id: string
          reason: string | null
          redeemed_at: string
          redeemed_by: string | null
          ticket_id: string | null
          voucher_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          balance_after: number
          id?: string
          reason?: string | null
          redeemed_at?: string
          redeemed_by?: string | null
          ticket_id?: string | null
          voucher_id: string
        }
        Update: {
          amount?: number
          balance_after?: number
          id?: string
          reason?: string | null
          redeemed_at?: string
          redeemed_by?: string | null
          ticket_id?: string | null
          voucher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "voucher_redemptions_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["ticket_id"]
          },
          {
            foreignKeyName: "voucher_redemptions_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voucher_redemptions_voucher_id_fkey"
            columns: ["voucher_id"]
            isOneToOne: false
            referencedRelation: "vouchers"
            referencedColumns: ["id"]
          },
        ]
      }
      vouchers: {
        Row: {
          buyer_customer_id: string | null
          buyer_email: string | null
          buyer_name: string | null
          buyer_phone: string | null
          code: string
          created_at: string
          created_by: string | null
          expiry_date: string
          id: string
          internal_note: string | null
          is_paid: boolean | null
          original_value: number
          payment_method: string | null
          recipient_message: string | null
          recipient_name: string | null
          remaining_balance: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          buyer_customer_id?: string | null
          buyer_email?: string | null
          buyer_name?: string | null
          buyer_phone?: string | null
          code: string
          created_at?: string
          created_by?: string | null
          expiry_date: string
          id?: string
          internal_note?: string | null
          is_paid?: boolean | null
          original_value: number
          payment_method?: string | null
          recipient_message?: string | null
          recipient_name?: string | null
          remaining_balance: number
          status?: string
          updated_at?: string
        }
        Update: {
          buyer_customer_id?: string | null
          buyer_email?: string | null
          buyer_name?: string | null
          buyer_phone?: string | null
          code?: string
          created_at?: string
          created_by?: string | null
          expiry_date?: string
          id?: string
          internal_note?: string | null
          is_paid?: boolean | null
          original_value?: number
          payment_method?: string | null
          recipient_message?: string | null
          recipient_name?: string | null
          remaining_balance?: number
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "vouchers_buyer_customer_id_fkey"
            columns: ["buyer_customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vouchers_buyer_customer_id_fkey"
            columns: ["buyer_customer_id"]
            isOneToOne: false
            referencedRelation: "pending_booking_confirmations"
            referencedColumns: ["customer_id"]
          },
        ]
      }
      whatsapp_notifications: {
        Row: {
          created_at: string
          delivered_at: string | null
          error_message: string | null
          id: string
          message_type: string
          phone_number: string
          recipient_id: string
          recipient_type: string
          sent_at: string | null
          status: string
          template_name: string | null
          whatsapp_message_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivered_at?: string | null
          error_message?: string | null
          id?: string
          message_type: string
          phone_number: string
          recipient_id: string
          recipient_type: string
          sent_at?: string | null
          status?: string
          template_name?: string | null
          whatsapp_message_id?: string | null
        }
        Update: {
          created_at?: string
          delivered_at?: string | null
          error_message?: string | null
          id?: string
          message_type?: string
          phone_number?: string
          recipient_id?: string
          recipient_type?: string
          sent_at?: string | null
          status?: string
          template_name?: string | null
          whatsapp_message_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      pending_booking_confirmations: {
        Row: {
          conversation_id: string | null
          created_at: string | null
          customer_email: string | null
          customer_id: string | null
          customer_name: string | null
          item_count: number | null
          source_channel: string | null
          status: string | null
          ticket_id: string | null
          ticket_number: string | null
          total_amount: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      assign_instructor_to_course_week: {
        Args: {
          p_assistant_instructor_id?: string
          p_course_id: string
          p_instructor_id: string
          p_week_start_date: string
        }
        Returns: Json
      }
      b05_office_create: {
        Args: { p: Json; p_actor: string; p_kind: string }
        Returns: Json
      }
      b07a_office_multi: {
        Args: { p: Json; p_actor: string; p_mode: string }
        Returns: Json
      }
      bc_2627_staff_group_blocks: {
        Args: {
          p_block: string
          p_course: string
          p_dates: string[]
          p_duration: number
        }
        Returns: Json
      }
      bc_2627_staff_group_book: {
        Args: { p: Json; p_actor: string }
        Returns: Json
      }
      bc_2627_staff_group_options: {
        Args: { p_dates: string[]; p_sport: string }
        Returns: Json
      }
      bc_apply_batch: {
        Args: { p_limit?: number; p_run: string }
        Returns: Json
      }
      bc_finish_run: { Args: { p_run: string }; Returns: Json }
      bc_recovery_dry_run: {
        Args: { p_instructor_ids?: string[]; p_run: string }
        Returns: Json
      }
      bc_register_import_photo: {
        Args: {
          p_height: number
          p_path: string
          p_run: string
          p_sha: string
          p_source_id: string
          p_width: number
        }
        Returns: string
      }
      bc_register_manual_photo: {
        Args: {
          p_height: number
          p_instructor: string
          p_path: string
          p_width: number
        }
        Returns: string
      }
      cancel_participant_transfer_request: {
        Args: { p_request_id: string }
        Returns: Json
      }
      check_recurring_block_conflicts: {
        Args: {
          p_end_time: string
          p_instructor_id: string
          p_start_time: string
          p_valid_from: string
          p_valid_until: string
          p_weekdays: number[]
        }
        Returns: {
          booking_date: string
          booking_id: string
          participant_name: string
          time_end: string
          time_start: string
        }[]
      }
      copy_instructor_assignments_from_previous_week: {
        Args: { p_target_week_start_date: string }
        Returns: Json
      }
      course_delete_if_unused: {
        Args: { p_actor: string; p_course: string }
        Returns: Json
      }
      course_dependencies: { Args: { p_course: string }; Returns: Json }
      course_set_archived: {
        Args: { p_actor: string; p_archive: boolean; p_course: string }
        Returns: Json
      }
      create_next_friday_race_event: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      create_participant_transfer_request: {
        Args: {
          p_participant_id: string
          p_source_group_id: string
          p_target_group_id: string
        }
        Returns: Json
      }
      create_provisional_reservation: {
        Args: { p_payload: Json }
        Returns: Json
      }
      duplicate_products_for_season: {
        Args: { p_source_season_id: string; p_target_season_id: string }
        Returns: number
      }
      expire_reservations: { Args: Record<PropertyKey, never>; Returns: number }
      finalize_provisional_reservation: {
        Args: {
          p_customer: Json
          p_notes?: string
          p_participants: Json
          p_ticket_id: string
          p_token: string
        }
        Returns: Json
      }
      generate_group_course_instances_for_week: {
        Args: { p_week_start_date: string }
        Returns: Json
      }
      generate_ticket_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_training_groups_for_week: {
        Args: { p_week_start: string }
        Returns: Json
      }
      get_instructor_for_user: { Args: { _user_id: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      instructor_delete: { Args: { p_id: string }; Returns: undefined }
      instructor_deployment_gates: {
        Args: Record<PropertyKey, never>
        Returns: {
          instructor_id: string
          valid_from: string
          valid_until: string
        }[]
      }
      instructor_is_deployed: {
        Args: { _date: string; _instructor_id: string }
        Returns: boolean
      }
      instructor_ops_upsert: { Args: { p: Json }; Returns: string }
      instructor_pay_update: {
        Args: { p: Json; p_id: string }
        Returns: undefined
      }
      instructor_self: {
        Args: Record<PropertyKey, never>
        Returns: {
          avatar_url: string
          birth_date: string
          city: string
          country: string
          email: string
          entry_date: string
          first_name: string
          gender: string
          id: string
          languages: string[]
          last_name: string
          level: string
          phone: string
          real_time_status: string
          role: string
          roles: string[]
          specialization: string
          status: string
          street: string
          zip: string
        }[]
      }
      instructor_self_update: { Args: { p: Json }; Returns: undefined }
      instructors_ops_list: {
        Args: { p_id?: string }
        Returns: {
          avatar_url: string
          birth_date: string
          city: string
          country: string
          created_at: string
          email: string
          entry_date: string
          first_name: string
          gender: string
          id: string
          instructor_type: Database["public"]["Enums"]["instructor_role_type"]
          languages: string[]
          last_name: string
          level: string
          notes: string
          phone: string
          real_time_status: string
          role: string
          roles: string[]
          show_on_website: boolean
          specialization: string
          status: string
          street: string
          website_teaser: string
          zip: string
        }[]
      }
      instructors_pay_list: {
        Args: { p_id?: string }
        Returns: {
          ahv_number: string
          bank_name: string
          hourly_rate: number
          iban: string
          id: string
        }[]
      }
      is_admin_or_office: { Args: { _user_id: string }; Returns: boolean }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
      is_super_admin: { Args: { _user_id: string }; Returns: boolean }
      merge_customers: {
        Args: {
          p_fields?: Json
          p_participant_merges?: Json
          p_source_id: string
          p_target_id: string
        }
        Returns: Json
      }
      merge_participants: {
        Args: { p_fields?: Json; p_source_id: string; p_target_id: string }
        Returns: Json
      }
      merge_training_groups:
        | {
            Args: {
              p_instructor_id?: string
              p_new_group_name?: string
              p_source_group_ids: string[]
              p_target_group_id: string
            }
            Returns: Json
          }
        | {
            Args: {
              p_assistant_instructor_id?: string
              p_instructor_id?: string
              p_new_group_name?: string
              p_source_group_ids: string[]
              p_target_group_id: string
            }
            Returns: Json
          }
      move_participant_to_group: {
        Args: { p_enrollment_id: string; p_target_group_id: string }
        Returns: Json
      }
      pa_apply_slot: {
        Args: {
          p_date: string
          p_end: string
          p_id: string
          p_instr: string
          p_start: string
        }
        Returns: Json
      }
      pa_business_today: { Args: Record<PropertyKey, never>; Returns: string }
      pa_confirm_appointment: {
        Args: {
          p_action: string
          p_actor?: string
          p_appointment: string
          p_instructor: string
          p_reason: string
        }
        Returns: Json
      }
      pa_create_booking: { Args: { p: Json; p_actor: string }; Returns: Json }
      pa_create_booking_finalized: {
        Args: { p: Json; p_actor: string }
        Returns: Json
      }
      pa_create_quote: { Args: { p: Json }; Returns: Json }
      pa_discount_intent: {
        Args: { p: Json; p_require_reason: boolean }
        Returns: Json
      }
      pa_edit_booking: { Args: { p: Json; p_actor: string }; Returns: Json }
      pa_emit_change: {
        Args: {
          p_actor: string
          p_change: string
          p_details: Json
          p_ids: string[]
          p_ticket: string
        }
        Returns: undefined
      }
      pa_is_protected: { Args: { p_appointment_id: string }; Returns: Json }
      pa_l1_line_net: { Args: { p_appt: string }; Returns: number }
      pa_l1_requote: { Args: { p_targets: Json }; Returns: Json }
      pa_l1_write_pricing: { Args: { p_item: Json }; Returns: undefined }
      pa_lock_days: {
        Args: { p_dates: string[]; p_participants: string[] }
        Returns: undefined
      }
      pa_lock_slots: { Args: { p_targets: Json }; Returns: undefined }
      pa_move_appointment:
        | {
            Args: {
              p_actor: string
              p_date: string
              p_end: string
              p_id: string
              p_instr: string
              p_start: string
            }
            Returns: Json
          }
        | {
            Args: {
              p_ack: Json
              p_actor: string
              p_date: string
              p_end: string
              p_id: string
              p_instr: string
              p_start: string
            }
            Returns: Json
          }
      pa_period_update:
        | {
            Args: { p_actor: string; p_changes: Json; p_group: string }
            Returns: Json
          }
        | {
            Args: {
              p_ack: Json
              p_actor: string
              p_changes: Json
              p_group: string
            }
            Returns: Json
          }
      pa_price: {
        Args: {
          p_date: string
          p_end: string
          p_persons: number
          p_start: string
        }
        Returns: number
      }
      pa_price_request:
        | {
            Args: {
              p_intent: Json
              p_office: boolean
              p_product: string
              p_slots: Json
            }
            Returns: Json
          }
        | {
            Args: {
              p_context: Json
              p_intent: Json
              p_office: boolean
              p_product: string
              p_slots: Json
            }
            Returns: Json
          }
      pa_private_day_context:
        | {
            Args: { p_dates: string[]; p_participants: string[] }
            Returns: Json
          }
        | {
            Args: {
              p_dates: string[]
              p_exclude: string[]
              p_participants: string[]
            }
            Returns: Json
          }
      pa_product_quote: {
        Args: {
          p_date: string
          p_end: string
          p_office: boolean
          p_persons: number
          p_product: string
          p_start: string
        }
        Returns: Json
      }
      pa_recalc_ticket_total: { Args: { p_ticket: string }; Returns: number }
      pa_reconcile_report: {
        Args: Record<PropertyKey, never>
        Returns: {
          item_total_after: number
          item_total_before: number
          planned_action: string
          skip_reason: string
          ticket_id: string
          ticket_total: number
        }[]
      }
      pa_same_day_discount: {
        Args: { p_percent: number; p_slots: Json; p_threshold: number }
        Returns: Json
      }
      pa_slot_conflicts: {
        Args: {
          p_date: string
          p_end: string
          p_exclude_appointment?: string
          p_instructor: string
          p_start: string
        }
        Returns: {
          kind: string
          ref_id: string
          time_end: string
          time_start: string
        }[]
      }
      pa_slot_is_free: {
        Args: {
          p_date: string
          p_end: string
          p_exclude_appointment?: string
          p_instructor: string
          p_start: string
        }
        Returns: boolean
      }
      preview_customer_merge: {
        Args: { p_source_id: string; p_target_id: string }
        Returns: Json
      }
      private_tariff_activation_ok: {
        Args: { p_product: string }
        Returns: boolean
      }
      product_delete: {
        Args: { p_actor: string; p_product: string }
        Returns: Json
      }
      product_offering_shape_ok: {
        Args: { b: Json; d: string[]; k: string; w: number[] }
        Returns: boolean
      }
      product_series_dates: {
        Args: { p_end: string; p_start: string; p_weekdays: number[] }
        Returns: string[]
      }
      public_private_display_shape: { Args: { w: Json }; Returns: boolean }
      public_private_tariff_projection: {
        Args: { p_product: string; p_season: string }
        Returns: Json
      }
      queue_confirmation_reminders: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      quote_bc_2627_product: {
        Args: { p_items: Json; p_participants: number; p_product_id: string }
        Returns: Json
      }
      respond_to_participant_transfer: {
        Args: { p_request_id: string; p_response: string }
        Returns: Json
      }
      rollback_entity_merge: { Args: { p_merge_id: string }; Returns: Json }
      save_product_private_tariff_rules: {
        Args: {
          p_actor: string
          p_expected_revision: number
          p_product: string
          p_rules: Json
        }
        Returns: Json
      }
      save_product_public_offering: {
        Args: { p_actor: string; p_offering: Json; p_product_id: string }
        Returns: Json
      }
      save_public_private_tariff_display: {
        Args: {
          p_actor: string
          p_expected_revision: number
          p_information: Json
          p_product_id: string
          p_season_id: string
          p_verify: boolean
        }
        Returns: Json
      }
      search_customers: {
        Args: { p_limit?: number; p_query: string }
        Returns: {
          city: string
          country: string
          customer_number: string
          customer_type: string
          email: string
          first_name: string
          id: string
          last_name: string
          match_rank: number
          match_reason: string
          organization_name: string
          participant_names: string[]
          phone: string
        }[]
      }
      set_instructor_capabilities: {
        Args: { p_capability_ids: string[]; p_instructor_id: string }
        Returns: undefined
      }
      split_training_group: {
        Args: { p_new_groups: Json; p_source_group_id: string }
        Returns: Json
      }
      staff_booking_finalize: {
        Args: { f: Json; p_actor: string; p_ticket: string }
        Returns: undefined
      }
      staff_guest_level_ok: {
        Args: { p_level: string; p_sport: string }
        Returns: boolean
      }
      update_private_appointment: {
        Args: {
          p_appointment_id: string
          p_date: string
          p_instructor_id: string
          p_time_end: string
          p_time_start: string
        }
        Returns: Json
      }
      validate_product_series_selection: {
        Args: { p_dates: string[]; p_product_id: string; p_sequence: number }
        Returns: Json
      }
      yeti_digits: { Args: { t: string }; Returns: string }
      yeti_normalize: { Args: { t: string }; Returns: string }
    }
    Enums: {
      app_role: "admin" | "office" | "teacher" | "super_admin"
      instructor_role_type: "teacher" | "assistant"
      inventory_condition: "Neu" | "Ok" | "Ausgebleicht" | "Ersetzen"
      inventory_item_status:
        | "Verfügbar"
        | "Ausgeliehen"
        | "Verloren"
        | "In Reparatur"
      rental_item_status:
        | "Ausgeliehen"
        | "Rückgabe initiiert"
        | "Zurückgegeben"
        | "Verloren gemeldet"
      rental_status:
        | "Wartet auf Quittierung"
        | "Ausgeliehen"
        | "Teilweise zurückgegeben"
        | "Abgeschlossen"
      return_condition: "Ok" | "Beschädigt" | "Verloren"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "office", "teacher", "super_admin"],
      instructor_role_type: ["teacher", "assistant"],
      inventory_condition: ["Neu", "Ok", "Ausgebleicht", "Ersetzen"],
      inventory_item_status: [
        "Verfügbar",
        "Ausgeliehen",
        "Verloren",
        "In Reparatur",
      ],
      rental_item_status: [
        "Ausgeliehen",
        "Rückgabe initiiert",
        "Zurückgegeben",
        "Verloren gemeldet",
      ],
      rental_status: [
        "Wartet auf Quittierung",
        "Ausgeliehen",
        "Teilweise zurückgegeben",
        "Abgeschlossen",
      ],
      return_condition: ["Ok", "Beschädigt", "Verloren"],
    },
  },
} as const
