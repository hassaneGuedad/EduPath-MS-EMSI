import { Header } from '../components/layout/Header';
import { ProfileCard } from '../components/dashboard/ProfileCard';
import { Card } from '../components/common/Card';
import { profileStats, students } from '../data/mockData';

export function ProfileAnalysis() {
  const generatePCAData = () => {
    return students.map(student => {
      const baseX = Math.random() * 200 - 100;
      const baseY = Math.random() * 200 - 100;

      let offsetX = 0;
      let offsetY = 0;

      switch (student.profile) {
        case 'assidu':
          offsetX = 50;
          offsetY = 50;
          break;
        case 'en_difficulte':
          offsetX = -50;
          offsetY = -50;
          break;
        case 'procrastinateur':
          offsetX = -50;
          offsetY = 50;
          break;
        case 'irregulier':
          offsetX = 50;
          offsetY = -50;
          break;
      }

      return {
        id: student.id,
        name: student.name,
        profile: student.profile,
        x: baseX + offsetX + (Math.random() - 0.5) * 40,
        y: baseY + offsetY + (Math.random() - 0.5) * 40
      };
    });
  };

  const pcaData = generatePCAData();

  const profileColors: Record<string, string> = {
    assidu: '#10B981',
    en_difficulte: '#EF4444',
    procrastinateur: '#F59E0B',
    irregulier: '#3B82F6'
  };

  const profileLabels: Record<string, string> = {
    assidu: 'Assidu',
    en_difficulte: 'En difficulté',
    procrastinateur: 'Procrastinateur',
    irregulier: 'Irrégulier'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Analyse des Profils" />

      <main className="p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Vue d'ensemble des profils</h2>
          <p className="text-gray-600">
            Analyse des 4 profils types détectés par clustering machine learning
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {profileStats.map((stats) => (
            <ProfileCard key={stats.profile} stats={stats} />
          ))}
        </div>

        <Card className="p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Distribution Spatiale (PCA 2D)
          </h3>
          <p className="text-sm text-gray-600 mb-6">
            Représentation des étudiants dans un espace à 2 dimensions après réduction de dimensionnalité
          </p>

          <div className="relative bg-gray-50 rounded-lg p-8" style={{ height: '500px' }}>
            <svg width="100%" height="100%" viewBox="-150 -150 300 300" className="overflow-visible">
              <line x1="-150" y1="0" x2="150" y2="0" stroke="#D1D5DB" strokeWidth="1" />
              <line x1="0" y1="-150" x2="0" y2="150" stroke="#D1D5DB" strokeWidth="1" />

              <text x="145" y="-5" fill="#6B7280" fontSize="10">PC1</text>
              <text x="5" y="-140" fill="#6B7280" fontSize="10">PC2</text>

              {pcaData.map((point) => (
                <g key={point.id}>
                  <circle
                    cx={point.x}
                    cy={-point.y}
                    r="4"
                    fill={profileColors[point.profile]}
                    opacity="0.7"
                    className="hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    <title>{point.name} - {profileLabels[point.profile]}</title>
                  </circle>
                </g>
              ))}
            </svg>

            <div className="absolute bottom-4 right-4 bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <p className="text-xs font-semibold text-gray-700 mb-2">Légende</p>
              <div className="space-y-2">
                {Object.entries(profileLabels).map(([key, label]) => (
                  <div key={key} className="flex items-center space-x-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: profileColors[key] }}
                    />
                    <span className="text-xs text-gray-600">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Tableau Comparatif des Profils
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Profil
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Étudiants
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Note Moyenne
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Engagement
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Caractéristiques Principales
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {profileStats.map((stats) => (
                  <tr key={stats.profile}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: stats.color }}
                        />
                        <span className="font-medium text-gray-900">
                          {profileLabels[stats.profile]}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-gray-900">{stats.count}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-gray-900">{stats.averageGrade.toFixed(1)}/20</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div
                            className="h-2 rounded-full"
                            style={{
                              width: `${stats.averageEngagement}%`,
                              backgroundColor: stats.color
                            }}
                          />
                        </div>
                        <span className="text-sm text-gray-600">
                          {Math.round(stats.averageEngagement)}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-600">
                        {stats.characteristics[0]}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </main>
    </div>
  );
}
