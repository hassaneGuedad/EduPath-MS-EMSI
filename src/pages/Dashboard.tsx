import { useNavigate } from 'react-router-dom';
import { Users, TrendingUp, AlertCircle, Activity } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { KPICard } from '../components/dashboard/KPICard';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { LineChart } from '../components/charts/LineChart';
import { BarChart } from '../components/charts/BarChart';
import { PieChart } from '../components/charts/PieChart';
import { useStudents } from '../hooks/useStudents';
import { classOverview, weeklyEngagementData, gradeDistributionData, profileStats } from '../data/mockData';

export function Dashboard() {
  const navigate = useNavigate();
  const { getAtRiskStudents } = useStudents();
  const atRiskStudents = getAtRiskStudents(5);

  const profileDistributionData = profileStats.map(p => p.count);
  const profileLabels = ['Assidu', 'En difficulté', 'Procrastinateur', 'Irrégulier'];
  const profileColors = ['#10B981', '#EF4444', '#F59E0B', '#3B82F6'];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Dashboard" />

      <main className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="Total Étudiants"
            value={classOverview.totalStudents}
            icon={Users}
            color="bg-blue-500"
          />
          <KPICard
            title="Taux de Réussite"
            value={`${classOverview.averageSuccessRate}%`}
            icon={TrendingUp}
            trend={{ value: 5.2, isPositive: true }}
            color="bg-green-500"
          />
          <KPICard
            title="Engagement Moyen"
            value={`${classOverview.averageEngagement}%`}
            icon={Activity}
            trend={{ value: 2.1, isPositive: true }}
            color="bg-orange-500"
          />
          <KPICard
            title="Étudiants à Risque"
            value={classOverview.atRiskStudents}
            icon={AlertCircle}
            color="bg-red-500"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Évolution de l'Engagement
            </h3>
            <div className="h-64">
              <LineChart
                labels={weeklyEngagementData.map(d => d.week)}
                datasets={[
                  {
                    label: 'Engagement (%)',
                    data: weeklyEngagementData.map(d => d.engagement),
                    borderColor: '#3B82F6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)'
                  }
                ]}
                yAxisLabel="Engagement (%)"
              />
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Distribution des Notes
            </h3>
            <div className="h-64">
              <BarChart
                labels={gradeDistributionData.map(d => d.range)}
                datasets={[
                  {
                    label: 'Nombre d\'étudiants',
                    data: gradeDistributionData.map(d => d.count),
                    backgroundColor: '#3B82F6'
                  }
                ]}
                yAxisLabel="Nombre d'étudiants"
              />
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Répartition des Profils
            </h3>
            <div className="h-64">
              <PieChart
                labels={profileLabels}
                data={profileDistributionData}
                colors={profileColors}
              />
            </div>
          </Card>

          <Card className="p-6 lg:col-span-2">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Étudiants Nécessitant une Attention
            </h3>
            <div className="space-y-3">
              {atRiskStudents.map((student) => (
                <div
                  key={student.id}
                  onClick={() => navigate(`/student/${student.id}`)}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                >
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{student.name}</p>
                      <p className="text-sm text-gray-500">{student.email}</p>
                    </div>
                    <Badge profile={student.profile} size="sm" />
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-sm font-semibold text-red-600">
                      {student.averageGrade.toFixed(1)}/20
                    </p>
                    <p className="text-xs text-gray-500">
                      {student.engagementRate}% engagement
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
