import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Calendar, TrendingUp, Clock, Printer, Download } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { LineChart } from '../components/charts/LineChart';
import { RadarChart } from '../components/charts/RadarChart';
import { useStudents } from '../hooks/useStudents';
import {
  getGradeHistory,
  getConnectionHistory,
  getSkillRadar,
  getActivities,
  getRecommendations
} from '../data/mockData';

export function StudentDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getStudentById } = useStudents();

  const student = getStudentById(id || '');

  if (!student) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header title="Étudiant non trouvé" />
        <main className="p-8">
          <p className="text-gray-600">Aucun étudiant trouvé avec cet identifiant.</p>
          <Button onClick={() => navigate('/students')} className="mt-4">
            Retour à la liste
          </Button>
        </main>
      </div>
    );
  }

  const gradeHistory = getGradeHistory(student.id);
  const connectionHistory = getConnectionHistory(student.id);
  const skillRadar = getSkillRadar(student.id);
  const activities = getActivities(student.id);
  const recommendations = getRecommendations(student.id);

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'connexion': return '🔗';
      case 'devoir': return '📝';
      case 'forum': return '💬';
      case 'quiz': return '✓';
      default: return '•';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'low': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Détail Étudiant" />

      <main className="p-8">
        <button
          onClick={() => navigate('/students')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Retour à la liste</span>
        </button>

        <Card className="p-8 mb-6">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between">
            <div className="flex items-start space-x-6">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                {student.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{student.name}</h1>
                <div className="flex items-center space-x-4 text-gray-600 mb-3">
                  <div className="flex items-center space-x-2">
                    <Mail size={16} />
                    <span>{student.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar size={16} />
                    <span>Dernière connexion: {formatDate(student.lastLogin)}</span>
                  </div>
                </div>
                <Badge profile={student.profile} size="lg" />
              </div>
            </div>
            <div className="flex space-x-3 mt-4 md:mt-0">
              <Button variant="ghost" size="sm">
                <Printer size={18} className="mr-2" />
                Imprimer
              </Button>
              <Button variant="secondary" size="sm">
                <Download size={18} className="mr-2" />
                Exporter
              </Button>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <Card className="p-6">
            <div className="flex items-center space-x-3 mb-2">
              <TrendingUp size={20} className="text-blue-500" />
              <p className="text-sm text-gray-600">Note Moyenne</p>
            </div>
            <p className="text-3xl font-bold text-gray-900">{student.averageGrade.toFixed(1)}/20</p>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3 mb-2">
              <Calendar size={20} className="text-green-500" />
              <p className="text-sm text-gray-600">Taux de Présence</p>
            </div>
            <p className="text-3xl font-bold text-gray-900">{student.attendanceRate}%</p>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3 mb-2">
              <TrendingUp size={20} className="text-orange-500" />
              <p className="text-sm text-gray-600">Connexions/semaine</p>
            </div>
            <p className="text-3xl font-bold text-gray-900">{student.connectionsPerWeek}</p>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3 mb-2">
              <Clock size={20} className="text-purple-500" />
              <p className="text-sm text-gray-600">Temps Moyen (min)</p>
            </div>
            <p className="text-3xl font-bold text-gray-900">{student.averageTimeSpent}</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Évolution des Notes</h3>
            <div className="h-64">
              <LineChart
                labels={gradeHistory.grades.map((_, i) => `Éval ${i + 1}`)}
                datasets={[
                  {
                    label: 'Notes',
                    data: gradeHistory.grades.map(g => g.grade),
                    borderColor: '#3B82F6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)'
                  }
                ]}
                yAxisLabel="Note (/20)"
              />
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Fréquence de Connexion</h3>
            <div className="h-64">
              <LineChart
                labels={connectionHistory.connections.map(c => c.week)}
                datasets={[
                  {
                    label: 'Connexions',
                    data: connectionHistory.connections.map(c => c.count),
                    borderColor: '#10B981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)'
                  }
                ]}
                yAxisLabel="Nombre de connexions"
              />
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Compétences</h3>
            <div className="h-80">
              <RadarChart
                labels={Object.keys(skillRadar.skills)}
                data={Object.values(skillRadar.skills)}
              />
            </div>
          </Card>

          <Card className="p-6 lg:col-span-2">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Activités Récentes</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {activities.slice(0, 10).map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg"
                >
                  <span className="text-xl">{getActivityIcon(activity.type)}</span>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{activity.title}</p>
                    <p className="text-sm text-gray-500">{formatDate(activity.date)}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {recommendations.length > 0 && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommandations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="p-4 border-2 border-gray-200 rounded-lg"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{rec.title}</h4>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(rec.priority)}`}>
                      {rec.priority === 'high' ? 'Prioritaire' : rec.priority === 'medium' ? 'Moyen' : 'Faible'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{rec.description}</p>
                </div>
              ))}
            </div>
          </Card>
        )}
      </main>
    </div>
  );
}
