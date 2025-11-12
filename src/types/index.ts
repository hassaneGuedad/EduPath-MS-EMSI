export type StudentProfile = 'assidu' | 'en_difficulte' | 'procrastinateur' | 'irregulier';

export interface Student {
  id: string;
  name: string;
  email: string;
  profile: StudentProfile;
  averageGrade: number;
  engagementRate: number;
  lastLogin: Date;
  attendanceRate: number;
  connectionsPerWeek: number;
  averageTimeSpent: number;
  avatar?: string;
}

export interface Activity {
  id: string;
  studentId: string;
  type: 'connexion' | 'devoir' | 'forum' | 'quiz';
  title: string;
  date: Date;
  details?: string;
}

export interface GradeHistory {
  studentId: string;
  grades: Array<{
    date: Date;
    grade: number;
    subject: string;
  }>;
}

export interface ConnectionHistory {
  studentId: string;
  connections: Array<{
    week: string;
    count: number;
  }>;
}

export interface SkillRadar {
  studentId: string;
  skills: {
    Math: number;
    Physique: number;
    Programmation: number;
    Communication: number;
    Analyse: number;
  };
}

export interface ProfileStats {
  profile: StudentProfile;
  count: number;
  averageGrade: number;
  averageEngagement: number;
  characteristics: string[];
  color: string;
}

export interface ClassOverview {
  totalStudents: number;
  averageSuccessRate: number;
  averageEngagement: number;
  atRiskStudents: number;
  activeStudents: number;
}

export interface Recommendation {
  id: string;
  type: 'tutoring' | 'resource' | 'monitoring' | 'encouragement';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
}
