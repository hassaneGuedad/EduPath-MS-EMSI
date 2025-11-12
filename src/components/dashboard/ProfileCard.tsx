import { Card } from '../common/Card';
import { ProfileStats } from '../../types';

interface ProfileCardProps {
  stats: ProfileStats;
}

export function ProfileCard({ stats }: ProfileCardProps) {
  const profileLabels: Record<string, string> = {
    assidu: 'Assidu',
    en_difficulte: 'En difficulté',
    procrastinateur: 'Procrastinateur',
    irregulier: 'Irrégulier'
  };

  return (
    <Card className="p-6">
      <div className="flex items-center space-x-4 mb-4">
        <div
          className="w-4 h-4 rounded-full"
          style={{ backgroundColor: stats.color }}
        />
        <h3 className="text-lg font-semibold text-gray-900">
          {profileLabels[stats.profile]}
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-600">Étudiants</p>
          <p className="text-2xl font-bold text-gray-900">{stats.count}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Note moyenne</p>
          <p className="text-2xl font-bold text-gray-900">
            {stats.averageGrade.toFixed(1)}/20
          </p>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-2">Engagement moyen</p>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="h-2 rounded-full transition-all duration-300"
            style={{
              width: `${stats.averageEngagement}%`,
              backgroundColor: stats.color
            }}
          />
        </div>
        <p className="text-sm text-gray-700 mt-1">{Math.round(stats.averageEngagement)}%</p>
      </div>

      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Caractéristiques:</p>
        <ul className="space-y-1">
          {stats.characteristics.map((char, index) => (
            <li key={index} className="text-sm text-gray-600 flex items-start">
              <span className="text-gray-400 mr-2">•</span>
              <span>{char}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
