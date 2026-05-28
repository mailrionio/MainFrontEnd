export default function PageLoader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Optional very subtle overlay */}
      <div className="absolute inset-0 bg-gray-50 dark:bg-gray-900" />

      <div className="relative">
        {/* Inverted white logo with pulse animation */}
        <img
          src={"/Mailrion/logomark-black.png"}
          alt="Loading..."
          width={140}
          height={140}
          className="dark:invert hue-rotate-180 animate-pulse-skeleton dark:animate-pulse-skeleton-dark drop-shadow-2xl"
        />
      </div>

      <style>{`
        @keyframes pulse-skeleton {
          0%,
          100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.05);
          }
        }

        .animate-pulse-skeleton {
          animation: pulse-skeleton 2s ease-in-out infinite;
        }

        @keyframes pulse-skeleton-dark {
          0%,
          100% {
            opacity: 0.1;
            transform: scale(1);
          }
          50% {
            opacity: 0.4;
            transform: scale(1.05);
          }
        }

        .animate-pulse-skeleton-dark {
          animation: pulse-skeleton-dark 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
