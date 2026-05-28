import { useState, useEffect, useCallback, FC } from "react";
import { FiRefreshCw, FiImage } from "react-icons/fi";

interface ThumbnailPreviewProps {
  url: string;
}

const ThumbnailPreview: FC<ThumbnailPreviewProps> = ({ url }) => {
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchThumbnail = useCallback(async () => {
    if (!url) {
      setError("No URL provided");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`/generate-thumbnail?url=${encodeURIComponent(url)}`, {
        method: "GET",
        credentials: "include", // if auth needed
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch thumbnail: ${response.status}`);
      }

      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      setThumbnailUrl(objectUrl);
    } catch (err: any) {
      setError(err.message || "Could not load thumbnail");
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    fetchThumbnail();

    // Cleanup object URL to prevent memory leaks
    return () => {
      if (thumbnailUrl) {
        URL.revokeObjectURL(thumbnailUrl);
      }
    };
  }, [fetchThumbnail, thumbnailUrl]);

  return (
    <div className="flex flex-col items-center space-y-3">
      {/* Loading Skeleton */}
      {loading && (
        <div className="w-52 h-40 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse flex items-center justify-center">
          <FiImage className="w-10 h-10 text-gray-400 dark:text-gray-500" />
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="text-center space-y-2">
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
          <button
            onClick={fetchThumbnail}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-primary hover:text-primary-dark transition-colors"
          >
            <FiRefreshCw className="w-4 h-4" />
            Retry
          </button>
        </div>
      )}

      {/* Thumbnail Image */}
      {!loading && !error && thumbnailUrl && (
        <img
          src={thumbnailUrl}
          alt={`Preview of ${url}`}
          className="w-52 h-40 object-cover rounded-lg border border-gray-300 dark:border-gray-600 shadow-sm"
          loading="lazy"
        />
      )}
    </div>
  );
};

export default ThumbnailPreview;