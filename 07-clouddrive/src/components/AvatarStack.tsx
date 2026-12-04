import type { User } from '../data/mockData'
interface AvatarStackProps {
  users: User[]
  max?: number
  size?: 'sm' | 'md'
}

export function AvatarStack({ users, max = 3, size = 'sm' }: AvatarStackProps) {
  const visibleUsers = users.slice(0, max)
  const remainingCount = users.length - max

  const sizeClasses = {
    sm: 'w-7 h-7 text-[11px]',
    md: 'w-9 h-9 text-sm',
  }

  return (
    <div className="flex items-center">
      {visibleUsers.map((user, index) => (
        <div
          key={user.id}
          className={`${sizeClasses[size]} rounded-full flex items-center justify-center text-white font-semibold ring-2 ring-white transition-transform hover:scale-110 hover:z-10`}
          style={{
            backgroundColor: user.color,
            marginLeft: index === 0 ? 0 : '-8px',
            zIndex: visibleUsers.length - index,
          }}
          title={user.name}
        >
          {user.avatar}
        </div>
      ))}
      {remainingCount > 0 && (
        <div
          className={`${sizeClasses[size]} rounded-full flex items-center justify-center text-text-secondary font-semibold bg-white ring-2 ring-white`}
          style={{ marginLeft: '-8px' }}
        >
          +{remainingCount}
        </div>
      )}
    </div>
  )
}