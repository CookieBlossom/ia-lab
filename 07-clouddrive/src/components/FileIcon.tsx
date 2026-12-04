interface FileIconProps {
  format: 'doc' | 'sheet' | 'pdf' | 'image'
  size?: number
}

export function FileIcon({ format, size = 24 }: FileIconProps) {
  const colors = {
    doc: '#3B82F6',
    sheet: '#22C55E',
    pdf: '#EF4444',
    image: '#F59E0B',
  }

  const color = colors[format]

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Sombra sutil */}
      <path
        d="M6 4C6 2.89543 6.89543 2 8 2H18L26 10V28C26 29.1046 25.1046 30 24 30H8C6.89543 30 6 29.1046 6 28V4Z"
        fill={color}
        opacity="0.12"
      />
      {/* Cuerpo del documento */}
      <path
        d="M6 4C6 2.89543 6.89543 2 8 2H18L26 10V28C26 29.1046 25.1046 30 24 30H8C6.89543 30 6 29.1046 6 28V4Z"
        fill="white"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Esquina doblada */}
      <path
        d="M18 2V8C18 9.10457 18.8954 10 20 10H26"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Badge de formato */}
      <rect x="7" y="17" width="18" height="8" rx="1.5" fill={color} />

      {/* Letras del formato (paths) */}
      {format === 'doc' && (
        <path
          d="M10 19.5V23.5H12.5C13.6 23.5 14.5 22.6 14.5 21.5C14.5 20.4 13.6 19.5 12.5 19.5H10ZM11.5 20.5H12.3C12.7 20.5 13 20.8 13 21.2V21.8C13 22.2 12.7 22.5 12.3 22.5H11.5V20.5Z"
          fill="white"
        />
      )}
      {format === 'sheet' && (
        <path
          d="M10 19.5V23.5H14.5V19.5H10ZM11.5 20.5H13V21.2H11.5V20.5ZM11.5 21.8H13V22.5H11.5V21.8Z"
          fill="white"
        />
      )}
      {format === 'pdf' && (
        <path
          d="M10 19.5H11.2C11.8 19.5 12.2 19.9 12.2 20.5C12.2 21.1 11.8 21.5 11.2 21.5H11V23.5H10V19.5ZM11 20.5H11.1C11.3 20.5 11.4 20.4 11.4 20.2V20.8C11.4 20.6 11.3 20.5 11.1 20.5H11V20.5ZM13 19.5H14.5C15.1 19.5 15.5 19.9 15.5 20.5V23.5H14.5V22H13.8V23.5H13V19.5ZM13.8 20.5H14.4C14.6 20.5 14.7 20.4 14.7 20.2V21.3C14.7 21.1 14.6 21 14.4 21H13.8V20.5Z"
          fill="white"
        />
      )}
      {format === 'image' && (
        <g>
          <rect x="10" y="19.5" width="12" height="4" rx="0.5" fill="white" opacity="0.3" />
          <circle cx="12.5" cy="21" r="0.8" fill="white" />
          <path d="M14 23L16 20.5L18 22L20 20.5L22 23H14Z" fill="white" />
        </g>
      )}
    </svg>
  )
}