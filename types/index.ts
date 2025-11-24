export type Role = 'admin' | 'contributor';

export interface User {
  id: string;
  email: string;
  role: Role;
  name: string;
}

export interface Patient {
  id: string;
  name: string;
  dob: string;
  conditions: string[];
}

export type PillarKey = 'heart_brain' | 'checkups_cancer' | 'mobility_safety' | 'metabolic';
export type Status = 'stable' | 'warning' | 'critical';

export interface Pillar {
  key: PillarKey;
  label: string;
  status: Status;
  last_checked: string; // ISO Date
  metrics: { label: string; value: string; trend?: 'up' | 'down' | 'flat' }[];
}

export type VisitStatus = 'scheduled' | 'completed' | 'preparing';

export interface Visit {
  id: string;
  doctor_name: string;
  specialty: string;
  date: string; // ISO Date
  status: VisitStatus;
}

export interface Question {
  id: string;
  text: string;
  status: 'pending' | 'asked' | 'skipped';
  owner: string; // User ID
}

export interface VisitPacket {
  visit_id: string;
  questions: Question[];
  vitals_snapshot: Record<string, string>; // e.g., "BP": "135/85"
  med_list_version: string;
  med_count: number;
}

export interface GuidelineRule {
  id: string;
  topic: string;
  trigger_condition: string;
  recommended_task: string;
}