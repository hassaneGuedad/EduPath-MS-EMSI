import { StudentProfile } from '../../types';

interface BadgeProps {
  profile: StudentProfile;
  size?: 'sm' | 'md' | 'lg';
}

const profileConfig = {
  assidu: {
    label: 'Assidu',
    color: 'bg-green-100 text-green-800 border-green-200'
  },
  en_difficulte: {
    label: 'En difficulté',
    color: 'bg-red-100 text-red-800 border-red-200'
  },
  procrastinateur: {
    label: 'Procrastinateur',
    color: 'bg-orange-100 text-orange-800 border-orange-200'
  },
  irregulier: {
    label: 'Irrégulier',
    color: 'bg-blue-100 text-blue-800 border-blue-200'
  }
};

export function Badge({ profile, size = 'md' }: BadgeProps) {
  const config = profileConfig[profile];

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-base'
  };

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border ${config.color} ${sizeClasses[size]}`}
    >
      {config.label}
    </span>
  );
}
