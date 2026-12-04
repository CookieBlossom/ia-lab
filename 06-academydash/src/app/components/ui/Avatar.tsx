import { useState } from 'react';
import { initials } from '@/app/lib/utils';

type AvatarProps = {
  name: string;
  src?: string;
  color?: string;
  size?: number;
  className?: string;
};

export function Avatar({ name, src, color = '#6D1ED4', size = 36, className = '' }: AvatarProps) {
  const [imgError, setImgError] = useState(false);
  const showImage = src && !imgError;

  return (
    <div
      className={`student-avatar ${className}`}
      style={{
        width: size,
        height: size,
        background: showImage ? 'transparent' : `${color}15`,
        color: showImage ? 'transparent' : color,
      }}
      aria-hidden="true"
    >
      {showImage ? (
        <img
          src={src}
          alt=""
          onError={() => setImgError(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
        />
      ) : (
        initials(name)
      )}
    </div>
  );
}