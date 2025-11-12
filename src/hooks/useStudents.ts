import { useState, useMemo } from 'react';
import { Student, StudentProfile } from '../types';
import { students as initialStudents } from '../data/mockData';

export function useStudents() {
  const [students] = useState<Student[]>(initialStudents);
  const [searchQuery, setSearchQuery] = useState('');
  const [profileFilter, setProfileFilter] = useState<StudentProfile | 'all'>('all');
  const [gradeFilter, setGradeFilter] = useState<{ min: number; max: number }>({ min: 0, max: 20 });
  const [engagementFilter, setEngagementFilter] = useState<{ min: number; max: number }>({ min: 0, max: 100 });

  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.email.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesProfile = profileFilter === 'all' || student.profile === profileFilter;

      const matchesGrade = student.averageGrade >= gradeFilter.min && student.averageGrade <= gradeFilter.max;

      const matchesEngagement = student.engagementRate >= engagementFilter.min && student.engagementRate <= engagementFilter.max;

      return matchesSearch && matchesProfile && matchesGrade && matchesEngagement;
    });
  }, [students, searchQuery, profileFilter, gradeFilter, engagementFilter]);

  const getStudentById = (id: string) => students.find(s => s.id === id);

  const getAtRiskStudents = (limit: number = 5) => {
    return [...students]
      .filter(s => s.profile === 'en_difficulte' || s.averageGrade < 10)
      .sort((a, b) => a.averageGrade - b.averageGrade)
      .slice(0, limit);
  };

  return {
    students,
    filteredStudents,
    searchQuery,
    setSearchQuery,
    profileFilter,
    setProfileFilter,
    gradeFilter,
    setGradeFilter,
    engagementFilter,
    setEngagementFilter,
    getStudentById,
    getAtRiskStudents
  };
}
