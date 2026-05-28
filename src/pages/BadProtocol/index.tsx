import usePageMetadata from "@/components/UsePageMetadata";
import notfoundImg from "./Illustration.png";
import Button from "@/components/Button";

const BadProtocal = () => {
  usePageMetadata({
    title: "oops :), 500 server error",
    description: "server error, try again later.",
  });

  return (
    <div className="flex flex-col items-center justify-center min-h-dvh px-4 text-center bg-gray-50 dark:bg-gray-900">
      {/* Title */}
      <h1 className="text-5xl md:text-6xl font-semibold text-gray-900 dark:text-white leading-tight tracking-tight">
        Internal Server Error
      </h1>

      {/* Image */}
      <div className="mt-8 w-full max-w-md h-64 md:h-80">
        <img
          src={notfoundImg}
          alt="500 Internal Server Error"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Subtitle */}
      <h3 className="mt-6 text-3xl md:text-4xl font-semibold text-primary leading-tight tracking-tight">
        500 Error
      </h3>

      {/* Message */}
      <p className="mt-4 max-w-lg text-base md:text-lg text-gray-600 dark:text-gray-300">
        Oops! Internal Server Error, our technical team are working on it!
      </p>

      {/* CTA Button */}
      <div className="mt-8">
        <Button to={-1} text="Go Home" />
      </div>
    </div>
  );
};

export default BadProtocal;