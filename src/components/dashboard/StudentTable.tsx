import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, ArrowUpDown } from 'lucide-react';
import { Student, StudentProfile } from '../../types';
import { Badge } from '../common/Badge';
import { Card } from '../common/Card';

interface StudentTableProps {
  students: Student[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  profileFilter: StudentProfile | 'all';
  onProfileFilterChange: (profile: StudentProfile | 'all') => void;
}

type SortField = 'name' | 'averageGrade' | 'engagementRate' | 'lastLogin';
type SortOrder = 'asc' | 'desc';

export function StudentTable({
  students,
  searchQuery,
  onSearchChange,
  profileFilter,
  onProfileFilterChange
}: StudentTableProps) {
  const navigate = useNavigate();
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const sortedStudents = [...students].sort((a, b) => {
    let aValue: any = a[sortField];
    let bValue: any = b[sortField];

    if (sortField === 'lastLogin') {
      aValue = new Date(aValue).getTime();
      bValue = new Date(bValue).getTime();
    }

    if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - new Date(date).getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Aujourd'hui";
    if (diffDays === 1) return 'Hier';
    if (diffDays < 7) return `Il y a ${diffDays} jours`;
    return new Date(date).toLocaleDateString('fr-FR');
  };

  const getEngagementColor = (rate: number) => {
    if (rate >= 75) return 'text-green-600 bg-green-50';
    if (rate >= 50) return 'text-orange-600 bg-orange-50';
    return 'text-red-600 bg-red-50';
  };

  const getGradeColor = (grade: number) => {
    if (grade >= 15) return 'text-green-600';
    if (grade >= 10) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <Card>
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Rechercher par nom ou email..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Filter size={20} className="text-gray-500" />
            <select
              value={profileFilter}
              onChange={(e) => onProfileFilterChange(e.target.value as StudentProfile | 'all')}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Tous les profils</option>
              <option value="assidu">Assidu</option>
              <option value="en_difficulte">En difficulté</option>
              <option value="procrastinateur">Procrastinateur</option>
              <option value="irregulier">Irrégulier</option>
            </select>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-1 text-xs font-semibold text-gray-700 uppercase tracking-wider hover:text-gray-900"
                >
                  <span>Étudiant</span>
                  <ArrowUpDown size={14} />
                </button>
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Profil
              </th>
              <th className="px-6 py-4 text-left">
                <button
                  onClick={() => handleSort('averageGrade')}
                  className="flex items-center space-x-1 text-xs font-semibold text-gray-700 uppercase tracking-wider hover:text-gray-900"
                >
                  <span>Note Moyenne</span>
                  <ArrowUpDown size={14} />
                </button>
              </th>
              <th className="px-6 py-4 text-left">
                <button
                  onClick={() => handleSort('engagementRate')}
                  className="flex items-center space-x-1 text-xs font-semibold text-gray-700 uppercase tracking-wider hover:text-gray-900"
                >
                  <span>Engagement</span>
                  <ArrowUpDown size={14} />
                </button>
              </th>
              <th className="px-6 py-4 text-left">
                <button
                  onClick={() => handleSort('lastLogin')}
                  className="flex items-center space-x-1 text-xs font-semibold text-gray-700 uppercase tracking-wider hover:text-gray-900"
                >
                  <span>Dernière Connexion</span>
                  <ArrowUpDown size={14} />
                </button>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {sortedStudents.map((student) => (
              <tr
                key={student.id}
                onClick={() => navigate(`/student/${student.id}`)}
                className="hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <td className="px-6 py-4">
                  <div>
                    <div className="font-medium text-gray-900">{student.name}</div>
                    <div className="text-sm text-gray-500">{student.email}</div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <Badge profile={student.profile} />
                </td>
                <td className="px-6 py-4">
                  <span className={`font-semibold ${getGradeColor(student.averageGrade)}`}>
                    {student.averageGrade.toFixed(1)}/20
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-sm font-medium ${getEngagementColor(student.engagementRate)}`}>
                    {student.engagementRate}%
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-600">{formatDate(student.lastLogin)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {sortedStudents.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Aucun étudiant trouvé</p>
        </div>
      )}
    </Card>
  );
}
