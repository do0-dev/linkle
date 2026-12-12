// 자동 생성 파일 — 직접 수정하지 말 것 (npm run db:types)
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: { PostgrestVersion: "13" };
  public: {
    Tables: {
      audit_logs: {
        Row: {
          id: number;
          actor_id: string | null;
          action: string;
          entity_type: string;
          entity_id: string | null;
          club_id: string | null;
          business_id: string | null;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: number;
          actor_id?: string | null;
          action: string;
          entity_type: string;
          entity_id?: string | null;
          club_id?: string | null;
          business_id?: string | null;
          metadata?: Json;
          created_at?: string;
        };
        Update: {
          id?: number;
          actor_id?: string | null;
          action?: string;
          entity_type?: string;
          entity_id?: string | null;
          club_id?: string | null;
          business_id?: string | null;
          metadata?: Json;
          created_at?: string;
        };
        Relationships: [];
      };
      bookmarks: {
        Row: {
          user_id: string;
          target_type: Database["public"]["Enums"]["bookmark_target"];
          target_id: string;
          created_at: string;
        };
        Insert: {
          user_id?: string;
          target_type: Database["public"]["Enums"]["bookmark_target"];
          target_id: string;
          created_at?: string;
        };
        Update: {
          user_id?: string;
          target_type?: Database["public"]["Enums"]["bookmark_target"];
          target_id?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      bump_attempts: {
        Row: {
          id: number;
          session_id: string | null;
          user_id: string;
          stage: string;
          result: string;
          distance_m: number | null;
          accuracy_m: number | null;
          created_at: string;
        };
        Insert: {
          id?: number;
          session_id?: string | null;
          user_id: string;
          stage: string;
          result: string;
          distance_m?: number | null;
          accuracy_m?: number | null;
          created_at?: string;
        };
        Update: {
          id?: number;
          session_id?: string | null;
          user_id?: string;
          stage?: string;
          result?: string;
          distance_m?: number | null;
          accuracy_m?: number | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "bump_attempts_session_id_fkey";
            columns: ["session_id"];
            isOneToOne: false;
            referencedRelation: "bump_sessions";
            referencedColumns: ["id"];
          },
        ];
      };
      bump_checkins: {
        Row: {
          id: string;
          session_id: string;
          club_id: string;
          user_id: string;
          method: Database["public"]["Enums"]["checkin_method"];
          distance_m: number | null;
          accuracy_m: number | null;
          measured_at: string | null;
          server_received_at: string;
          manual_reason: string | null;
          approved_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          session_id: string;
          club_id: string;
          user_id: string;
          method: Database["public"]["Enums"]["checkin_method"];
          distance_m?: number | null;
          accuracy_m?: number | null;
          measured_at?: string | null;
          server_received_at?: string;
          manual_reason?: string | null;
          approved_by?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          session_id?: string;
          club_id?: string;
          user_id?: string;
          method?: Database["public"]["Enums"]["checkin_method"];
          distance_m?: number | null;
          accuracy_m?: number | null;
          measured_at?: string | null;
          server_received_at?: string;
          manual_reason?: string | null;
          approved_by?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "bump_checkins_club_id_fkey";
            columns: ["club_id"];
            isOneToOne: false;
            referencedRelation: "clubs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "bump_checkins_session_id_fkey";
            columns: ["session_id"];
            isOneToOne: false;
            referencedRelation: "bump_sessions";
            referencedColumns: ["id"];
          },
        ];
      };
      bump_manual_requests: {
        Row: {
          id: string;
          session_id: string;
          club_id: string;
          user_id: string;
          reason: string;
          status: Database["public"]["Enums"]["manual_request_status"];
          decided_by: string | null;
          decided_at: string | null;
          decision_note: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          session_id: string;
          club_id: string;
          user_id: string;
          reason: string;
          status?: Database["public"]["Enums"]["manual_request_status"];
          decided_by?: string | null;
          decided_at?: string | null;
          decision_note?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          session_id?: string;
          club_id?: string;
          user_id?: string;
          reason?: string;
          status?: Database["public"]["Enums"]["manual_request_status"];
          decided_by?: string | null;
          decided_at?: string | null;
          decision_note?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "bump_manual_requests_club_id_fkey";
            columns: ["club_id"];
            isOneToOne: false;
            referencedRelation: "clubs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "bump_manual_requests_session_id_fkey";
            columns: ["session_id"];
            isOneToOne: false;
            referencedRelation: "bump_sessions";
            referencedColumns: ["id"];
          },
        ];
      };
      bump_sessions: {
        Row: {
          id: string;
          club_id: string;
          event_id: string | null;
          partnership_id: string | null;
          title: string;
          place_name: string | null;
          center_lat: number;
          center_lng: number;
          radius_m: number;
          max_accuracy_m: number;
          opens_at: string;
          closes_at: string;
          expected_participants: number | null;
          status: Database["public"]["Enums"]["bump_session_status"];
          started_at: string | null;
          ended_at: string | null;
          end_reason: string | null;
          is_demo: boolean;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          club_id: string;
          event_id?: string | null;
          partnership_id?: string | null;
          title: string;
          place_name?: string | null;
          center_lat: number;
          center_lng: number;
          radius_m?: number;
          max_accuracy_m?: number;
          opens_at: string;
          closes_at: string;
          expected_participants?: number | null;
          status?: Database["public"]["Enums"]["bump_session_status"];
          started_at?: string | null;
          ended_at?: string | null;
          end_reason?: string | null;
          is_demo?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          club_id?: string;
          event_id?: string | null;
          partnership_id?: string | null;
          title?: string;
          place_name?: string | null;
          center_lat?: number;
          center_lng?: number;
          radius_m?: number;
          max_accuracy_m?: number;
          opens_at?: string;
          closes_at?: string;
          expected_participants?: number | null;
          status?: Database["public"]["Enums"]["bump_session_status"];
          started_at?: string | null;
          ended_at?: string | null;
          end_reason?: string | null;
          is_demo?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "bump_sessions_club_id_fkey";
            columns: ["club_id"];
            isOneToOne: false;
            referencedRelation: "clubs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "bump_sessions_event_id_fkey";
            columns: ["event_id"];
            isOneToOne: false;
            referencedRelation: "events";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "bump_sessions_partnership_id_fkey";
            columns: ["partnership_id"];
            isOneToOne: false;
            referencedRelation: "partnerships";
            referencedColumns: ["id"];
          },
        ];
      };
      business_memberships: {
        Row: {
          id: string;
          business_id: string;
          user_id: string;
          role: Database["public"]["Enums"]["business_role"];
          created_at: string;
        };
        Insert: {
          id?: string;
          business_id: string;
          user_id: string;
          role?: Database["public"]["Enums"]["business_role"];
          created_at?: string;
        };
        Update: {
          id?: string;
          business_id?: string;
          user_id?: string;
          role?: Database["public"]["Enums"]["business_role"];
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "business_memberships_business_id_fkey";
            columns: ["business_id"];
            isOneToOne: false;
            referencedRelation: "businesses";
            referencedColumns: ["id"];
          },
        ];
      };
      business_private_info: {
        Row: {
          business_id: string;
          registration_number: string | null;
          contact_name: string | null;
          contact_phone: string | null;
          contact_email: string | null;
          updated_at: string;
        };
        Insert: {
          business_id: string;
          registration_number?: string | null;
          contact_name?: string | null;
          contact_phone?: string | null;
          contact_email?: string | null;
          updated_at?: string;
        };
        Update: {
          business_id?: string;
          registration_number?: string | null;
          contact_name?: string | null;
          contact_phone?: string | null;
          contact_email?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "business_private_info_business_id_fkey";
            columns: ["business_id"];
            isOneToOne: true;
            referencedRelation: "businesses";
            referencedColumns: ["id"];
          },
        ];
      };
      businesses: {
        Row: {
          id: string;
          slug: string;
          name: string;
          short_description: string;
          description: string | null;
          category: Database["public"]["Enums"]["business_category"];
          region: string;
          address: string | null;
          website_url: string | null;
          instagram_url: string | null;
          logo_path: string | null;
          cover_path: string | null;
          open_to_partnerships: boolean;
          verification_status: Database["public"]["Enums"]["verification_status"];
          is_demo: boolean;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          short_description: string;
          description?: string | null;
          category: Database["public"]["Enums"]["business_category"];
          region: string;
          address?: string | null;
          website_url?: string | null;
          instagram_url?: string | null;
          logo_path?: string | null;
          cover_path?: string | null;
          open_to_partnerships?: boolean;
          verification_status?: Database["public"]["Enums"]["verification_status"];
          is_demo?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          name?: string;
          short_description?: string;
          description?: string | null;
          category?: Database["public"]["Enums"]["business_category"];
          region?: string;
          address?: string | null;
          website_url?: string | null;
          instagram_url?: string | null;
          logo_path?: string | null;
          cover_path?: string | null;
          open_to_partnerships?: boolean;
          verification_status?: Database["public"]["Enums"]["verification_status"];
          is_demo?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      campaigns: {
        Row: {
          id: string;
          business_id: string;
          title: string;
          type: Database["public"]["Enums"]["partnership_type"];
          summary: string;
          description: string | null;
          offer_items: string;
          offer_value_krw: number | null;
          quantity: number | null;
          target_categories: Database["public"]["Enums"]["club_category"][];
          target_regions: string[];
          min_members: number | null;
          target_participants: number | null;
          sns_posts_required: number;
          product_photos_required: number;
          slots: number | null;
          apply_deadline: string | null;
          activity_start: string | null;
          activity_end: string | null;
          cover_path: string | null;
          status: Database["public"]["Enums"]["campaign_status"];
          is_demo: boolean;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          business_id: string;
          title: string;
          type: Database["public"]["Enums"]["partnership_type"];
          summary: string;
          description?: string | null;
          offer_items: string;
          offer_value_krw?: number | null;
          quantity?: number | null;
          target_categories?: Database["public"]["Enums"]["club_category"][];
          target_regions?: string[];
          min_members?: number | null;
          target_participants?: number | null;
          sns_posts_required?: number;
          product_photos_required?: number;
          slots?: number | null;
          apply_deadline?: string | null;
          activity_start?: string | null;
          activity_end?: string | null;
          cover_path?: string | null;
          status?: Database["public"]["Enums"]["campaign_status"];
          is_demo?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          business_id?: string;
          title?: string;
          type?: Database["public"]["Enums"]["partnership_type"];
          summary?: string;
          description?: string | null;
          offer_items?: string;
          offer_value_krw?: number | null;
          quantity?: number | null;
          target_categories?: Database["public"]["Enums"]["club_category"][];
          target_regions?: string[];
          min_members?: number | null;
          target_participants?: number | null;
          sns_posts_required?: number;
          product_photos_required?: number;
          slots?: number | null;
          apply_deadline?: string | null;
          activity_start?: string | null;
          activity_end?: string | null;
          cover_path?: string | null;
          status?: Database["public"]["Enums"]["campaign_status"];
          is_demo?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "campaigns_business_id_fkey";
            columns: ["business_id"];
            isOneToOne: false;
            referencedRelation: "businesses";
            referencedColumns: ["id"];
          },
        ];
      };
      club_memberships: {
        Row: {
          id: string;
          club_id: string;
          user_id: string;
          role: Database["public"]["Enums"]["club_role"];
          status: Database["public"]["Enums"]["membership_status"];
          message: string | null;
          decided_by: string | null;
          decided_at: string | null;
          joined_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          club_id: string;
          user_id: string;
          role?: Database["public"]["Enums"]["club_role"];
          status?: Database["public"]["Enums"]["membership_status"];
          message?: string | null;
          decided_by?: string | null;
          decided_at?: string | null;
          joined_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          club_id?: string;
          user_id?: string;
          role?: Database["public"]["Enums"]["club_role"];
          status?: Database["public"]["Enums"]["membership_status"];
          message?: string | null;
          decided_by?: string | null;
          decided_at?: string | null;
          joined_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "club_memberships_club_id_fkey";
            columns: ["club_id"];
            isOneToOne: false;
            referencedRelation: "clubs";
            referencedColumns: ["id"];
          },
        ];
      };
      clubs: {
        Row: {
          id: string;
          slug: string;
          name: string;
          short_description: string;
          description: string | null;
          school_id: string | null;
          is_intercollegiate: boolean;
          region: string;
          category: Database["public"]["Enums"]["club_category"];
          tags: string[];
          logo_path: string | null;
          cover_path: string | null;
          visibility: Database["public"]["Enums"]["visibility"];
          is_recruiting: boolean;
          open_to_partnerships: boolean;
          founded_year: number | null;
          instagram_url: string | null;
          member_count: number;
          verification_status: Database["public"]["Enums"]["verification_status"];
          is_demo: boolean;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          short_description: string;
          description?: string | null;
          school_id?: string | null;
          is_intercollegiate?: boolean;
          region: string;
          category: Database["public"]["Enums"]["club_category"];
          tags?: string[];
          logo_path?: string | null;
          cover_path?: string | null;
          visibility?: Database["public"]["Enums"]["visibility"];
          is_recruiting?: boolean;
          open_to_partnerships?: boolean;
          founded_year?: number | null;
          instagram_url?: string | null;
          member_count?: number;
          verification_status?: Database["public"]["Enums"]["verification_status"];
          is_demo?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          name?: string;
          short_description?: string;
          description?: string | null;
          school_id?: string | null;
          is_intercollegiate?: boolean;
          region?: string;
          category?: Database["public"]["Enums"]["club_category"];
          tags?: string[];
          logo_path?: string | null;
          cover_path?: string | null;
          visibility?: Database["public"]["Enums"]["visibility"];
          is_recruiting?: boolean;
          open_to_partnerships?: boolean;
          founded_year?: number | null;
          instagram_url?: string | null;
          member_count?: number;
          verification_status?: Database["public"]["Enums"]["verification_status"];
          is_demo?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "clubs_school_id_fkey";
            columns: ["school_id"];
            isOneToOne: false;
            referencedRelation: "schools";
            referencedColumns: ["id"];
          },
        ];
      };
      comments: {
        Row: {
          id: string;
          post_id: string;
          author_id: string | null;
          body: string;
          created_at: string;
          deleted_at: string | null;
        };
        Insert: {
          id?: string;
          post_id: string;
          author_id?: string | null;
          body: string;
          created_at?: string;
          deleted_at?: string | null;
        };
        Update: {
          id?: string;
          post_id?: string;
          author_id?: string | null;
          body?: string;
          created_at?: string;
          deleted_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "comments_post_id_fkey";
            columns: ["post_id"];
            isOneToOne: false;
            referencedRelation: "posts";
            referencedColumns: ["id"];
          },
        ];
      };
      conversation_members: {
        Row: {
          conversation_id: string;
          user_id: string;
          last_read_at: string | null;
        };
        Insert: {
          conversation_id: string;
          user_id: string;
          last_read_at?: string | null;
        };
        Update: {
          conversation_id?: string;
          user_id?: string;
          last_read_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "conversation_members_conversation_id_fkey";
            columns: ["conversation_id"];
            isOneToOne: false;
            referencedRelation: "conversations";
            referencedColumns: ["id"];
          },
        ];
      };
      conversations: {
        Row: {
          id: string;
          partnership_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          partnership_id?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          partnership_id?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "conversations_partnership_id_fkey";
            columns: ["partnership_id"];
            isOneToOne: true;
            referencedRelation: "partnerships";
            referencedColumns: ["id"];
          },
        ];
      };
      events: {
        Row: {
          id: string;
          club_id: string;
          partnership_id: string | null;
          title: string;
          description: string | null;
          starts_at: string;
          ends_at: string | null;
          place_name: string | null;
          visibility: Database["public"]["Enums"]["visibility"];
          is_demo: boolean;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          club_id: string;
          partnership_id?: string | null;
          title: string;
          description?: string | null;
          starts_at: string;
          ends_at?: string | null;
          place_name?: string | null;
          visibility?: Database["public"]["Enums"]["visibility"];
          is_demo?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          club_id?: string;
          partnership_id?: string | null;
          title?: string;
          description?: string | null;
          starts_at?: string;
          ends_at?: string | null;
          place_name?: string | null;
          visibility?: Database["public"]["Enums"]["visibility"];
          is_demo?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "events_club_id_fkey";
            columns: ["club_id"];
            isOneToOne: false;
            referencedRelation: "clubs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "events_partnership_id_fkey";
            columns: ["partnership_id"];
            isOneToOne: false;
            referencedRelation: "partnerships";
            referencedColumns: ["id"];
          },
        ];
      };
      messages: {
        Row: {
          id: string;
          conversation_id: string;
          sender_id: string | null;
          body: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          conversation_id: string;
          sender_id?: string | null;
          body: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          conversation_id?: string;
          sender_id?: string | null;
          body?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey";
            columns: ["conversation_id"];
            isOneToOne: false;
            referencedRelation: "conversations";
            referencedColumns: ["id"];
          },
        ];
      };
      moderation_reports: {
        Row: {
          id: string;
          reporter_id: string | null;
          target_type: Database["public"]["Enums"]["moderation_target"];
          target_id: string;
          reason: string;
          status: Database["public"]["Enums"]["moderation_status"];
          resolved_by: string | null;
          resolved_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          reporter_id?: string | null;
          target_type: Database["public"]["Enums"]["moderation_target"];
          target_id: string;
          reason: string;
          status?: Database["public"]["Enums"]["moderation_status"];
          resolved_by?: string | null;
          resolved_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          reporter_id?: string | null;
          target_type?: Database["public"]["Enums"]["moderation_target"];
          target_id?: string;
          reason?: string;
          status?: Database["public"]["Enums"]["moderation_status"];
          resolved_by?: string | null;
          resolved_at?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          type: string;
          title: string;
          body: string | null;
          link: string | null;
          read_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          type: string;
          title: string;
          body?: string | null;
          link?: string | null;
          read_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          type?: string;
          title?: string;
          body?: string | null;
          link?: string | null;
          read_at?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      partnership_deliverables: {
        Row: {
          id: string;
          partnership_id: string;
          terms_id: string;
          kind: Database["public"]["Enums"]["deliverable_kind"];
          label: string;
          required_count: number;
          due_date: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          partnership_id: string;
          terms_id: string;
          kind: Database["public"]["Enums"]["deliverable_kind"];
          label: string;
          required_count: number;
          due_date?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          partnership_id?: string;
          terms_id?: string;
          kind?: Database["public"]["Enums"]["deliverable_kind"];
          label?: string;
          required_count?: number;
          due_date?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "partnership_deliverables_partnership_id_fkey";
            columns: ["partnership_id"];
            isOneToOne: false;
            referencedRelation: "partnerships";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "partnership_deliverables_terms_id_fkey";
            columns: ["terms_id"];
            isOneToOne: false;
            referencedRelation: "partnership_terms";
            referencedColumns: ["id"];
          },
        ];
      };
      partnership_reports: {
        Row: {
          id: string;
          partnership_id: string;
          status: Database["public"]["Enums"]["report_status"];
          summary: string | null;
          self_reported_reach: number | null;
          self_reported_note: string | null;
          business_feedback: string | null;
          revision_count: number;
          submitted_at: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          partnership_id: string;
          status?: Database["public"]["Enums"]["report_status"];
          summary?: string | null;
          self_reported_reach?: number | null;
          self_reported_note?: string | null;
          business_feedback?: string | null;
          revision_count?: number;
          submitted_at?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          partnership_id?: string;
          status?: Database["public"]["Enums"]["report_status"];
          summary?: string | null;
          self_reported_reach?: number | null;
          self_reported_note?: string | null;
          business_feedback?: string | null;
          revision_count?: number;
          submitted_at?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "partnership_reports_partnership_id_fkey";
            columns: ["partnership_id"];
            isOneToOne: true;
            referencedRelation: "partnerships";
            referencedColumns: ["id"];
          },
        ];
      };
      partnership_status_history: {
        Row: {
          id: number;
          partnership_id: string;
          from_status: Database["public"]["Enums"]["partnership_status"] | null;
          to_status: Database["public"]["Enums"]["partnership_status"];
          actor_id: string | null;
          actor_side: Database["public"]["Enums"]["party_side"] | null;
          note: string | null;
          created_at: string;
        };
        Insert: {
          id?: number;
          partnership_id: string;
          from_status?:
            Database["public"]["Enums"]["partnership_status"] | null;
          to_status: Database["public"]["Enums"]["partnership_status"];
          actor_id?: string | null;
          actor_side?: Database["public"]["Enums"]["party_side"] | null;
          note?: string | null;
          created_at?: string;
        };
        Update: {
          id?: number;
          partnership_id?: string;
          from_status?:
            Database["public"]["Enums"]["partnership_status"] | null;
          to_status?: Database["public"]["Enums"]["partnership_status"];
          actor_id?: string | null;
          actor_side?: Database["public"]["Enums"]["party_side"] | null;
          note?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "partnership_status_history_partnership_id_fkey";
            columns: ["partnership_id"];
            isOneToOne: false;
            referencedRelation: "partnerships";
            referencedColumns: ["id"];
          },
        ];
      };
      partnership_terms: {
        Row: {
          id: string;
          partnership_id: string;
          version: number;
          proposed_by: Database["public"]["Enums"]["party_side"];
          proposed_user_id: string | null;
          status: Database["public"]["Enums"]["terms_status"];
          sponsored_items: string;
          quantity: number | null;
          sponsorship_value_krw: number | null;
          activity_date: string | null;
          target_participants: number | null;
          sns_posts_required: number;
          product_photos_required: number;
          other_conditions: string | null;
          submission_deadline: string | null;
          note: string | null;
          responded_user_id: string | null;
          responded_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          partnership_id: string;
          version: number;
          proposed_by: Database["public"]["Enums"]["party_side"];
          proposed_user_id?: string | null;
          status?: Database["public"]["Enums"]["terms_status"];
          sponsored_items: string;
          quantity?: number | null;
          sponsorship_value_krw?: number | null;
          activity_date?: string | null;
          target_participants?: number | null;
          sns_posts_required?: number;
          product_photos_required?: number;
          other_conditions?: string | null;
          submission_deadline?: string | null;
          note?: string | null;
          responded_user_id?: string | null;
          responded_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          partnership_id?: string;
          version?: number;
          proposed_by?: Database["public"]["Enums"]["party_side"];
          proposed_user_id?: string | null;
          status?: Database["public"]["Enums"]["terms_status"];
          sponsored_items?: string;
          quantity?: number | null;
          sponsorship_value_krw?: number | null;
          activity_date?: string | null;
          target_participants?: number | null;
          sns_posts_required?: number;
          product_photos_required?: number;
          other_conditions?: string | null;
          submission_deadline?: string | null;
          note?: string | null;
          responded_user_id?: string | null;
          responded_at?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "partnership_terms_partnership_id_fkey";
            columns: ["partnership_id"];
            isOneToOne: false;
            referencedRelation: "partnerships";
            referencedColumns: ["id"];
          },
        ];
      };
      partnerships: {
        Row: {
          id: string;
          club_id: string;
          business_id: string;
          campaign_id: string | null;
          type: Database["public"]["Enums"]["partnership_type"];
          title: string;
          message: string | null;
          initiated_by: Database["public"]["Enums"]["party_side"];
          initiated_user_id: string | null;
          status: Database["public"]["Enums"]["partnership_status"];
          current_terms_id: string | null;
          confirmed_at: string | null;
          completed_at: string | null;
          closed_reason: string | null;
          is_demo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          club_id: string;
          business_id: string;
          campaign_id?: string | null;
          type: Database["public"]["Enums"]["partnership_type"];
          title: string;
          message?: string | null;
          initiated_by: Database["public"]["Enums"]["party_side"];
          initiated_user_id?: string | null;
          status?: Database["public"]["Enums"]["partnership_status"];
          current_terms_id?: string | null;
          confirmed_at?: string | null;
          completed_at?: string | null;
          closed_reason?: string | null;
          is_demo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          club_id?: string;
          business_id?: string;
          campaign_id?: string | null;
          type?: Database["public"]["Enums"]["partnership_type"];
          title?: string;
          message?: string | null;
          initiated_by?: Database["public"]["Enums"]["party_side"];
          initiated_user_id?: string | null;
          status?: Database["public"]["Enums"]["partnership_status"];
          current_terms_id?: string | null;
          confirmed_at?: string | null;
          completed_at?: string | null;
          closed_reason?: string | null;
          is_demo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "partnerships_business_id_fkey";
            columns: ["business_id"];
            isOneToOne: false;
            referencedRelation: "businesses";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "partnerships_campaign_id_fkey";
            columns: ["campaign_id"];
            isOneToOne: false;
            referencedRelation: "campaigns";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "partnerships_club_id_fkey";
            columns: ["club_id"];
            isOneToOne: false;
            referencedRelation: "clubs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "partnerships_current_terms_fk";
            columns: ["current_terms_id"];
            isOneToOne: false;
            referencedRelation: "partnership_terms";
            referencedColumns: ["id"];
          },
        ];
      };
      platform_admins: {
        Row: {
          user_id: string;
          note: string | null;
          created_at: string;
        };
        Insert: {
          user_id: string;
          note?: string | null;
          created_at?: string;
        };
        Update: {
          user_id?: string;
          note?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      posts: {
        Row: {
          id: string;
          club_id: string;
          author_id: string | null;
          event_id: string | null;
          body: string;
          image_paths: string[];
          visibility: Database["public"]["Enums"]["visibility"];
          is_demo: boolean;
          created_at: string;
          updated_at: string;
          deleted_at: string | null;
        };
        Insert: {
          id?: string;
          club_id: string;
          author_id?: string | null;
          event_id?: string | null;
          body: string;
          image_paths?: string[];
          visibility?: Database["public"]["Enums"]["visibility"];
          is_demo?: boolean;
          created_at?: string;
          updated_at?: string;
          deleted_at?: string | null;
        };
        Update: {
          id?: string;
          club_id?: string;
          author_id?: string | null;
          event_id?: string | null;
          body?: string;
          image_paths?: string[];
          visibility?: Database["public"]["Enums"]["visibility"];
          is_demo?: boolean;
          created_at?: string;
          updated_at?: string;
          deleted_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "posts_club_id_fkey";
            columns: ["club_id"];
            isOneToOne: false;
            referencedRelation: "clubs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "posts_event_id_fkey";
            columns: ["event_id"];
            isOneToOne: false;
            referencedRelation: "events";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          id: string;
          display_name: string;
          avatar_path: string | null;
          school_id: string | null;
          major: string | null;
          bio: string | null;
          intent: Database["public"]["Enums"]["account_intent"] | null;
          onboarded_at: string | null;
          is_demo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          display_name: string;
          avatar_path?: string | null;
          school_id?: string | null;
          major?: string | null;
          bio?: string | null;
          intent?: Database["public"]["Enums"]["account_intent"] | null;
          onboarded_at?: string | null;
          is_demo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          display_name?: string;
          avatar_path?: string | null;
          school_id?: string | null;
          major?: string | null;
          bio?: string | null;
          intent?: Database["public"]["Enums"]["account_intent"] | null;
          onboarded_at?: string | null;
          is_demo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profiles_school_id_fkey";
            columns: ["school_id"];
            isOneToOne: false;
            referencedRelation: "schools";
            referencedColumns: ["id"];
          },
        ];
      };
      reactions: {
        Row: {
          post_id: string;
          user_id: string;
          created_at: string;
        };
        Insert: {
          post_id: string;
          user_id?: string;
          created_at?: string;
        };
        Update: {
          post_id?: string;
          user_id?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "reactions_post_id_fkey";
            columns: ["post_id"];
            isOneToOne: false;
            referencedRelation: "posts";
            referencedColumns: ["id"];
          },
        ];
      };
      report_evidence: {
        Row: {
          id: string;
          report_id: string;
          partnership_id: string;
          deliverable_id: string | null;
          type: Database["public"]["Enums"]["evidence_type"];
          storage_path: string | null;
          url: string | null;
          caption: string | null;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          report_id: string;
          partnership_id: string;
          deliverable_id?: string | null;
          type: Database["public"]["Enums"]["evidence_type"];
          storage_path?: string | null;
          url?: string | null;
          caption?: string | null;
          created_by?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          report_id?: string;
          partnership_id?: string;
          deliverable_id?: string | null;
          type?: Database["public"]["Enums"]["evidence_type"];
          storage_path?: string | null;
          url?: string | null;
          caption?: string | null;
          created_by?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "report_evidence_deliverable_id_fkey";
            columns: ["deliverable_id"];
            isOneToOne: false;
            referencedRelation: "partnership_deliverables";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "report_evidence_partnership_id_fkey";
            columns: ["partnership_id"];
            isOneToOne: false;
            referencedRelation: "partnerships";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "report_evidence_report_id_fkey";
            columns: ["report_id"];
            isOneToOne: false;
            referencedRelation: "partnership_reports";
            referencedColumns: ["id"];
          },
        ];
      };
      schools: {
        Row: {
          id: string;
          name: string;
          campus: string | null;
          region: string;
          is_demo: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          campus?: string | null;
          region: string;
          is_demo?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          campus?: string | null;
          region?: string;
          is_demo?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: {
      apply_to_club: {
        Args: { p_club_id: string; p_message?: string };
        Returns: string;
      };
      bump_checkin: {
        Args: {
          p_claim_id: string;
          p_lat: number;
          p_lng: number;
          p_accuracy_m: number;
          p_measured_at: string;
        };
        Returns: Json;
      };
      bump_claim_qr: {
        Args: { p_token: string };
        Returns: Json;
      };
      bump_decide_manual: {
        Args: { p_request_id: string; p_approve: boolean; p_note?: string };
        Returns: undefined;
      };
      bump_end_session: {
        Args: { p_session_id: string; p_reason?: string };
        Returns: undefined;
      };
      bump_issue_qr_token: {
        Args: { p_session_id: string };
        Returns: Json;
      };
      bump_request_manual: {
        Args: { p_session_id: string; p_reason: string };
        Returns: string;
      };
      bump_start_session: {
        Args: { p_session_id: string };
        Returns: undefined;
      };
      club_activity_stats: {
        Args: { p_club_id: string };
        Returns: {
          sessions_90d: number;
          checkins_90d: number;
          avg_participants: number;
          last_activity_at: string;
        }[];
      };
      decide_membership: {
        Args: { p_membership_id: string; p_approve: boolean };
        Returns: undefined;
      };
      leave_club: {
        Args: { p_club_id: string };
        Returns: undefined;
      };
      my_club_benefits: {
        Args: never;
        Returns: {
          partnership_id: string;
          club_id: string;
          club_name: string;
          business_name: string;
          business_slug: string;
          type: Database["public"]["Enums"]["partnership_type"];
          title: string;
          sponsored_items: string;
          activity_date: string;
          status: Database["public"]["Enums"]["partnership_status"];
        }[];
      };
      partnership_accept_terms: {
        Args: { p_partnership_id: string; p_terms_id: string };
        Returns: undefined;
      };
      partnership_bump_summary: {
        Args: { p_partnership_id: string };
        Returns: {
          session_count: number;
          checkin_count: number;
          auto_count: number;
          manual_count: number;
          unique_participants: number;
        }[];
      };
      partnership_cancel: {
        Args: { p_partnership_id: string; p_reason?: string };
        Returns: undefined;
      };
      partnership_counter: {
        Args: { p_partnership_id: string; p_terms: Json };
        Returns: string;
      };
      partnership_decline: {
        Args: { p_partnership_id: string; p_reason?: string };
        Returns: undefined;
      };
      partnership_propose: {
        Args: {
          p_side: Database["public"]["Enums"]["party_side"];
          p_club_id: string;
          p_business_id: string;
          p_campaign_id: string;
          p_title: string;
          p_message: string;
          p_terms: Json;
        };
        Returns: string;
      };
      partnership_reject_terms: {
        Args: { p_partnership_id: string; p_terms_id: string; p_note?: string };
        Returns: undefined;
      };
      partnership_review_report: {
        Args: {
          p_partnership_id: string;
          p_approve: boolean;
          p_feedback?: string;
        };
        Returns: undefined;
      };
      partnership_save_report: {
        Args: {
          p_partnership_id: string;
          p_summary: string;
          p_self_reported_reach?: number;
          p_self_reported_note?: string;
        };
        Returns: string;
      };
      partnership_start: {
        Args: { p_partnership_id: string };
        Returns: undefined;
      };
      partnership_submit_report: {
        Args: { p_partnership_id: string };
        Returns: undefined;
      };
      set_member_role: {
        Args: {
          p_membership_id: string;
          p_role: Database["public"]["Enums"]["club_role"];
        };
        Returns: undefined;
      };
    };
    Enums: {
      account_intent: "member" | "business";
      bookmark_target: "club" | "campaign" | "business";
      bump_session_status: "scheduled" | "active" | "ended" | "cancelled";
      business_category:
        | "food_beverage"
        | "sports_leisure"
        | "fashion_beauty"
        | "health_fitness"
        | "education_books"
        | "it_electronics"
        | "venue_space"
        | "etc";
      business_role: "owner" | "manager" | "staff";
      campaign_status: "draft" | "open" | "closed" | "archived";
      checkin_method: "qr_gps" | "manual";
      club_category:
        "sports" | "culture_arts" | "academic" | "hobby" | "volunteer" | "etc";
      club_role: "owner" | "manager" | "member";
      deliverable_kind:
        "participants" | "sns_post" | "product_photo" | "custom";
      evidence_type: "product_photo" | "group_photo" | "sns_post" | "other";
      manual_request_status: "pending" | "approved" | "rejected";
      membership_status:
        "pending" | "approved" | "rejected" | "left" | "removed";
      moderation_status: "open" | "reviewing" | "resolved" | "dismissed";
      moderation_target:
        | "post"
        | "comment"
        | "club"
        | "business"
        | "campaign"
        | "message"
        | "profile";
      partnership_status:
        | "proposed"
        | "negotiating"
        | "confirmed"
        | "in_progress"
        | "report_submitted"
        | "revision_requested"
        | "completed"
        | "declined"
        | "cancelled";
      partnership_type: "product_sponsorship" | "venue_partnership";
      party_side: "club" | "business";
      report_status: "draft" | "submitted" | "revision_requested" | "approved";
      terms_status: "proposed" | "accepted" | "rejected" | "superseded";
      verification_status: "unverified" | "pending" | "verified" | "rejected";
      visibility: "public" | "members";
    };
    CompositeTypes: { [_ in never]: never };
  };
};

type PublicSchema = Database["public"];
export type Tables<T extends keyof PublicSchema["Tables"]> =
  PublicSchema["Tables"][T]["Row"];
export type TablesInsert<T extends keyof PublicSchema["Tables"]> =
  PublicSchema["Tables"][T]["Insert"];
export type TablesUpdate<T extends keyof PublicSchema["Tables"]> =
  PublicSchema["Tables"][T]["Update"];
export type Enums<T extends keyof PublicSchema["Enums"]> =
  PublicSchema["Enums"][T];
