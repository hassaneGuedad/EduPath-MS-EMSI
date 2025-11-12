import {
  Student,
  Activity,
  GradeHistory,
  ConnectionHistory,
  SkillRadar,
  ProfileStats,
  ClassOverview,
  Recommendation,
  StudentProfile
} from '../types';

const firstNames = ['Alice', 'Bob', 'Claire', 'David', 'Emma', 'François', 'Gabrielle', 'Hugo', 'Isabelle', 'Jean', 'Karim', 'Laura', 'Marc', 'Nadia', 'Olivier', 'Pierre', 'Quentin', 'Rose', 'Sophie', 'Thomas'];
const lastNames = ['Martin', 'Bernard', 'Dubois', 'Thomas', 'Robert', 'Richard', 'Petit', 'Durand', 'Leroy', 'Moreau', 'Simon', 'Laurent', 'Lefebvre', 'Michel', 'Garcia', 'David', 'Bertrand', 'Roux', 'Vincent', 'Fournier'];

const profiles: StudentProfile[] = ['assidu', 'en_difficulte', 'procrastinateur', 'irregulier'];
const profileDistribution = [0.35, 0.20, 0.25, 0.20];

function getRandomProfile(): StudentProfile {
  const rand = Math.random();
  let cumulative = 0;
  for (let i = 0; i < profiles.length; i++) {
    cumulative += profileDistribution[i];
    if (rand < cumulative) return profiles[i];
  }
  return profiles[0];
}

function generateStudents(): Student[] {
  const students: Student[] = [];

  for (let i = 0; i < 50; i++) {
    const profile = getRandomProfile();
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];

    let averageGrade = 0;
    let engagementRate = 0;
    let attendanceRate = 0;
    let connectionsPerWeek = 0;

    switch (profile) {
      case 'assidu':
        averageGrade = 14 + Math.random() * 5;
        engagementRate = 75 + Math.random() * 25;
        attendanceRate = 85 + Math.random() * 15;
        connectionsPerWeek = 8 + Math.random() * 7;
        break;
      case 'en_difficulte':
        averageGrade = 5 + Math.random() * 5;
        engagementRate = 20 + Math.random() * 30;
        attendanceRate = 40 + Math.random() * 30;
        connectionsPerWeek = 2 + Math.random() * 3;
        break;
      case 'procrastinateur':
        averageGrade = 10 + Math.random() * 4;
        engagementRate = 40 + Math.random() * 25;
        attendanceRate = 50 + Math.random() * 25;
        connectionsPerWeek = 3 + Math.random() * 4;
        break;
      case 'irregulier':
        averageGrade = 11 + Math.random() * 5;
        engagementRate = 45 + Math.random() * 30;
        attendanceRate = 55 + Math.random() * 25;
        connectionsPerWeek = 4 + Math.random() * 5;
        break;
    }

    const daysAgo = Math.floor(Math.random() * 14);
    const lastLogin = new Date();
    lastLogin.setDate(lastLogin.getDate() - daysAgo);

    students.push({
      id: `STU${String(i + 1).padStart(3, '0')}`,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@university.edu`,
      profile,
      averageGrade: Math.round(averageGrade * 10) / 10,
      engagementRate: Math.round(engagementRate),
      lastLogin,
      attendanceRate: Math.round(attendanceRate),
      connectionsPerWeek: Math.round(connectionsPerWeek * 10) / 10,
      averageTimeSpent: Math.round((20 + Math.random() * 100) * 10) / 10
    });
  }

  return students.sort((a, b) => a.name.localeCompare(b.name));
}

export const students = generateStudents();

export function getGradeHistory(studentId: string): GradeHistory {
  const subjects = ['Mathématiques', 'Physique', 'Programmation', 'Analyse', 'Communication'];
  const student = students.find(s => s.id === studentId);
  const baseGrade = student?.averageGrade || 12;

  const grades = [];
  for (let i = 9; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - (i * 7));
    grades.push({
      date,
      grade: Math.max(0, Math.min(20, baseGrade + (Math.random() - 0.5) * 6)),
      subject: subjects[Math.floor(Math.random() * subjects.length)]
    });
  }

  return { studentId, grades };
}

export function getConnectionHistory(studentId: string): ConnectionHistory {
  const student = students.find(s => s.id === studentId);
  const baseConnections = student?.connectionsPerWeek || 5;

  const connections = [];
  for (let i = 11; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - (i * 7));
    const weekNum = Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 1).getTime()) / 604800000);
    connections.push({
      week: `S${weekNum}`,
      count: Math.max(0, Math.round(baseConnections + (Math.random() - 0.5) * 4))
    });
  }

  return { studentId, connections };
}

export function getSkillRadar(studentId: string): SkillRadar {
  const student = students.find(s => s.id === studentId);
  const baseScore = (student?.averageGrade || 10) / 20 * 100;

  return {
    studentId,
    skills: {
      Math: Math.max(0, Math.min(100, baseScore + (Math.random() - 0.5) * 30)),
      Physique: Math.max(0, Math.min(100, baseScore + (Math.random() - 0.5) * 30)),
      Programmation: Math.max(0, Math.min(100, baseScore + (Math.random() - 0.5) * 30)),
      Communication: Math.max(0, Math.min(100, baseScore + (Math.random() - 0.5) * 30)),
      Analyse: Math.max(0, Math.min(100, baseScore + (Math.random() - 0.5) * 30))
    }
  };
}

export function getActivities(studentId: string): Activity[] {
  const activities: Activity[] = [];
  const types: Array<'connexion' | 'devoir' | 'forum' | 'quiz'> = ['connexion', 'devoir', 'forum', 'quiz'];

  for (let i = 0; i < 15; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const type = types[Math.floor(Math.random() * types.length)];

    let title = '';
    switch (type) {
      case 'connexion':
        title = 'Connexion à la plateforme';
        break;
      case 'devoir':
        title = `Devoir ${Math.floor(Math.random() * 10) + 1} rendu`;
        break;
      case 'forum':
        title = 'Participation au forum de discussion';
        break;
      case 'quiz':
        title = `Quiz ${Math.floor(Math.random() * 5) + 1} complété`;
        break;
    }

    activities.push({
      id: `ACT${studentId}_${i}`,
      studentId,
      type,
      title,
      date
    });
  }

  return activities;
}

export function getRecommendations(studentId: string): Recommendation[] {
  const student = students.find(s => s.id === studentId);
  const recommendations: Recommendation[] = [];

  if (!student) return recommendations;

  if (student.profile === 'en_difficulte') {
    recommendations.push({
      id: '1',
      type: 'tutoring',
      title: 'Tutorat recommandé',
      description: 'Proposer des séances de tutorat en mathématiques et physique pour renforcer les bases',
      priority: 'high'
    });
    recommendations.push({
      id: '2',
      type: 'resource',
      title: 'Ressources pédagogiques adaptées',
      description: 'Partager des vidéos explicatives et exercices progressifs',
      priority: 'high'
    });
  }

  if (student.profile === 'procrastinateur') {
    recommendations.push({
      id: '3',
      type: 'monitoring',
      title: 'Suivi rapproché',
      description: 'Mettre en place des échéances intermédiaires pour les projets',
      priority: 'medium'
    });
    recommendations.push({
      id: '4',
      type: 'encouragement',
      title: 'Gestion du temps',
      description: 'Proposer un atelier sur la gestion du temps et la planification',
      priority: 'medium'
    });
  }

  if (student.averageGrade < 10) {
    recommendations.push({
      id: '5',
      type: 'tutoring',
      title: 'Soutien académique urgent',
      description: 'Organiser un entretien individuel pour identifier les difficultés',
      priority: 'high'
    });
  }

  if (student.engagementRate < 50) {
    recommendations.push({
      id: '6',
      type: 'encouragement',
      title: 'Stimuler l\'engagement',
      description: 'Proposer des activités collaboratives et des projets pratiques',
      priority: 'medium'
    });
  }

  return recommendations;
}

export const profileStats: ProfileStats[] = [
  {
    profile: 'assidu',
    count: students.filter(s => s.profile === 'assidu').length,
    averageGrade: students.filter(s => s.profile === 'assidu').reduce((acc, s) => acc + s.averageGrade, 0) / students.filter(s => s.profile === 'assidu').length,
    averageEngagement: students.filter(s => s.profile === 'assidu').reduce((acc, s) => acc + s.engagementRate, 0) / students.filter(s => s.profile === 'assidu').length,
    characteristics: ['Taux de présence élevé (>85%)', 'Connexions régulières', 'Bonne performance académique', 'Engagement constant'],
    color: '#10B981'
  },
  {
    profile: 'en_difficulte',
    count: students.filter(s => s.profile === 'en_difficulte').length,
    averageGrade: students.filter(s => s.profile === 'en_difficulte').reduce((acc, s) => acc + s.averageGrade, 0) / students.filter(s => s.profile === 'en_difficulte').length,
    averageEngagement: students.filter(s => s.profile === 'en_difficulte').reduce((acc, s) => acc + s.engagementRate, 0) / students.filter(s => s.profile === 'en_difficulte').length,
    characteristics: ['Notes faibles (<10/20)', 'Faible engagement', 'Présence irrégulière', 'Besoin de soutien'],
    color: '#EF4444'
  },
  {
    profile: 'procrastinateur',
    count: students.filter(s => s.profile === 'procrastinateur').length,
    averageGrade: students.filter(s => s.profile === 'procrastinateur').reduce((acc, s) => acc + s.averageGrade, 0) / students.filter(s => s.profile === 'procrastinateur').length,
    averageEngagement: students.filter(s => s.profile === 'procrastinateur').reduce((acc, s) => acc + s.engagementRate, 0) / students.filter(s => s.profile === 'procrastinateur').length,
    characteristics: ['Travail de dernière minute', 'Connexions sporadiques', 'Potentiel non exploité', 'Gestion du temps à améliorer'],
    color: '#F59E0B'
  },
  {
    profile: 'irregulier',
    count: students.filter(s => s.profile === 'irregulier').length,
    averageGrade: students.filter(s => s.profile === 'irregulier').reduce((acc, s) => acc + s.averageGrade, 0) / students.filter(s => s.profile === 'irregulier').length,
    averageEngagement: students.filter(s => s.profile === 'irregulier').reduce((acc, s) => acc + s.engagementRate, 0) / students.filter(s => s.profile === 'irregulier').length,
    characteristics: ['Alternance haute/basse performance', 'Motivation fluctuante', 'Présence variable', 'Besoin de stabilité'],
    color: '#3B82F6'
  }
];

export const classOverview: ClassOverview = {
  totalStudents: students.length,
  averageSuccessRate: Math.round(students.reduce((acc, s) => acc + s.averageGrade, 0) / students.length / 20 * 100),
  averageEngagement: Math.round(students.reduce((acc, s) => acc + s.engagementRate, 0) / students.length),
  atRiskStudents: students.filter(s => s.profile === 'en_difficulte' || s.averageGrade < 10).length,
  activeStudents: students.filter(s => {
    const daysSinceLogin = Math.floor((Date.now() - s.lastLogin.getTime()) / (1000 * 60 * 60 * 24));
    return daysSinceLogin < 3;
  }).length
};

export const weeklyEngagementData = Array.from({ length: 4 }, (_, i) => {
  const week = 4 - i;
  return {
    week: `Semaine ${week}`,
    engagement: 60 + Math.random() * 20
  };
}).reverse();

export const gradeDistributionData = [
  { range: '0-5', count: students.filter(s => s.averageGrade < 5).length },
  { range: '5-10', count: students.filter(s => s.averageGrade >= 5 && s.averageGrade < 10).length },
  { range: '10-12', count: students.filter(s => s.averageGrade >= 10 && s.averageGrade < 12).length },
  { range: '12-15', count: students.filter(s => s.averageGrade >= 12 && s.averageGrade < 15).length },
  { range: '15-20', count: students.filter(s => s.averageGrade >= 15).length }
];
