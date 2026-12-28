import React from 'react'
import { useLanguage } from '../i18n/useLanguage'

interface LogoProps {
  className?: string
  color?: string
}

/**
 * Official Propin SVG wordmark + pin-check mark from propin.ai
 */
export const PropinLogo: React.FC<LogoProps> = ({
  className = 'h-5 w-auto',
  color = '#002A69',
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 106.303 19.923"
    overflow="visible"
    className={className}
    aria-label="Propin"
    role="img"
  >
    <g>
      <path
        d="M 37.264 2.845 C 38.639 4.257 39.327 6.031 39.327 8.163 C 39.327 10.296 38.644 12.064 37.278 13.468 C 35.912 14.871 34.303 15.572 32.451 15.572 C 30.599 15.572 29.074 15.067 27.821 14.057 L 27.821 19.923 L 26.163 19.923 C 25.032 19.923 24.116 19.006 24.116 17.875 L 24.116 1.148 L 27.821 1.148 L 27.821 2.271 C 29.055 1.241 30.599 0.727 32.451 0.727 C 34.303 0.727 35.888 1.434 37.264 2.846 Z M 34.626 11.209 C 35.365 10.451 35.735 9.436 35.735 8.164 C 35.735 6.892 35.365 5.873 34.626 5.105 C 33.887 4.337 32.947 3.954 31.806 3.954 C 30.759 3.954 29.832 4.347 29.027 5.133 C 28.223 5.918 27.82 6.928 27.82 8.164 C 27.82 9.399 28.223 10.405 29.027 11.181 C 29.832 11.957 30.759 12.346 31.806 12.346 C 32.947 12.346 33.887 11.968 34.626 11.209 Z M 50.919 1.063 L 50.723 4.628 L 49.909 4.628 C 46.579 4.628 44.913 6.63 44.913 10.633 L 44.913 15.151 L 43.256 15.151 C 42.125 15.151 41.209 14.234 41.208 13.103 L 41.208 1.147 L 44.913 1.147 L 44.913 3.701 C 46.186 1.867 47.86 0.95 49.936 0.95 C 50.367 0.95 50.694 0.987 50.919 1.063 Z M 64.303 2.873 C 65.772 4.249 66.506 6.013 66.506 8.164 C 66.506 10.316 65.772 12.079 64.303 13.454 C 62.834 14.829 61.052 15.516 58.957 15.516 C 56.861 15.516 55.018 14.829 53.54 13.454 C 52.062 12.079 51.323 10.315 51.323 8.164 C 51.323 6.012 52.062 4.249 53.54 2.873 C 55.018 1.498 56.823 0.811 58.957 0.811 C 61.09 0.811 62.834 1.498 64.303 2.873 Z M 61.708 11.18 C 62.512 10.404 62.914 9.398 62.914 8.163 C 62.914 6.927 62.512 5.923 61.708 5.146 C 60.903 4.37 59.986 3.981 58.958 3.981 C 57.929 3.981 56.951 4.364 56.138 5.132 C 55.323 5.899 54.917 6.909 54.917 8.163 C 54.917 9.417 55.324 10.427 56.138 11.194 C 56.952 11.961 57.892 12.345 58.958 12.345 C 60.024 12.345 60.904 11.957 61.708 11.18 Z M 81.536 2.845 C 82.911 4.257 83.598 6.031 83.598 8.163 C 83.598 10.296 82.916 12.064 81.549 13.468 C 80.184 14.871 78.574 15.572 76.722 15.572 C 74.871 15.572 73.346 15.067 72.092 14.057 L 72.092 19.923 L 70.435 19.923 C 69.304 19.923 68.388 19.006 68.387 17.875 L 68.387 1.148 L 72.092 1.148 L 72.092 2.271 C 73.327 1.241 74.871 0.727 76.722 0.727 C 78.574 0.727 80.16 1.434 81.536 2.846 Z M 78.898 11.209 C 79.637 10.451 80.007 9.436 80.007 8.164 C 80.007 6.892 79.637 5.873 78.898 5.105 C 78.159 4.337 77.219 3.954 76.078 3.954 C 75.029 3.954 74.104 4.347 73.299 5.133 C 72.494 5.918 72.092 6.928 72.092 8.164 C 72.092 9.399 72.494 10.405 73.299 11.181 C 74.104 11.957 75.031 12.346 76.078 12.346 C 77.219 12.346 78.159 11.968 78.898 11.209 Z M 85.676 13.104 L 85.676 1.148 L 89.38 1.148 L 89.38 15.152 L 87.723 15.152 C 86.593 15.152 85.676 14.236 85.676 13.105 Z M 104.759 2.368 C 105.788 3.463 106.303 4.881 106.303 6.62 L 106.303 15.152 L 102.598 15.152 L 102.598 7.406 C 102.598 6.415 102.341 5.62 101.827 5.021 C 101.312 4.423 100.624 4.123 99.763 4.123 C 97.443 4.123 96.283 5.732 96.283 8.95 L 96.283 15.153 L 94.626 15.153 C 93.495 15.153 92.578 14.236 92.578 13.105 L 92.578 1.149 L 96.283 1.149 L 96.283 2.412 C 97.406 1.29 98.874 0.729 100.689 0.729 C 102.372 0.729 103.729 1.276 104.758 2.371 Z M 12.701 12.567 C 12.679 12.589 12.657 12.612 12.636 12.634 L 8.486 16.784 L 4.337 12.634 C 2.048 10.346 2.048 6.623 4.337 4.336 C 5.435 3.231 6.929 2.613 8.486 2.617 C 10.053 2.617 11.527 3.228 12.636 4.336 C 12.991 4.692 13.3 5.09 13.552 5.52 C 13.833 6 14.41 6.271 14.928 6.188 L 16.198 4.918 C 16.047 4.608 15.973 4.467 15.812 4.194 C 15.446 3.57 15.001 2.995 14.489 2.483 C 11.178 -0.828 5.793 -0.828 2.483 2.483 C -0.828 5.793 -0.828 11.178 2.483 14.489 L 6.839 18.844 C 7.275 19.283 7.868 19.529 8.486 19.527 C 9.104 19.529 9.698 19.283 10.133 18.844 L 14.489 14.488 C 16.128 12.849 17.019 10.593 16.972 8.296 L 12.702 12.567 Z"
        fill={color}
      />
      <path
        d="M 8.793 11.856 C 8.458 11.856 8.123 11.728 7.866 11.473 L 5.562 9.169 C 5.051 8.657 5.051 7.827 5.562 7.315 C 6.074 6.804 6.904 6.804 7.416 7.315 L 8.793 8.692 L 13.53 3.955 C 14.042 3.444 14.872 3.444 15.384 3.955 C 15.895 4.467 15.895 5.297 15.384 5.809 L 9.72 11.473 C 9.474 11.719 9.141 11.857 8.793 11.856 Z"
        fill={color}
      />
    </g>
  </svg>
)

const OFFICIAL_CLIENTS = [
  { name: 'Mercado Pago', src: '/assets/clients/client-mercado-pago.png', height: 'h-7 sm:h-8' },
  { name: 'Arca Continental', src: '/assets/clients/client-arca.png', height: 'h-8 sm:h-9' },
  { name: 'Bepensa', src: '/assets/clients/client-bepensa.png', height: 'h-5 sm:h-6' },
  { name: 'Vendomática', src: '/assets/clients/client-vendomatica.png', height: 'h-4 sm:h-5' },
  { name: 'BBox', src: '/assets/clients/client-bbox.png', height: 'h-6 sm:h-6' },
  {
    name: 'Coca-Cola Southwest Beverages',
    src: '/assets/clients/client-coca-cola-southwest.png',
    height: 'h-8 sm:h-9',
  },
]

interface MarqueeProps {
  variant?: 'dark' | 'light'
}

export const OfficialClientMarquee: React.FC<MarqueeProps> = ({ variant = 'dark' }) => {
  const { t } = useLanguage()
  const loop = [...OFFICIAL_CLIENTS, ...OFFICIAL_CLIENTS, ...OFFICIAL_CLIENTS]
  const isDark = variant === 'dark'

  return (
    <div
      aria-label={t.marquee.ariaLabel}
      className="marquee-track relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-24 bg-gradient-to-r ${
          isDark ? 'from-[#060D1C]' : 'from-white'
        } to-transparent`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-24 bg-gradient-to-l ${
          isDark ? 'from-[#060D1C]' : 'from-white'
        } to-transparent`}
      />

      <div className="animate-marquee items-center">
        {loop.map((client, idx) => (
          <div
            key={`${client.name}-${idx}`}
            className="mx-8 sm:mx-12 flex h-10 items-center justify-center shrink-0"
          >
            <img
              src={client.src}
              alt={client.name}
              loading="eager"
              className={`${client.height} w-auto object-contain select-none transition-opacity duration-300 ${
                isDark
                  ? 'brightness-0 invert opacity-85 hover:opacity-100'
                  : 'brightness-0 opacity-70 hover:opacity-100'
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
