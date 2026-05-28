interface SpinnerProps {
  title?: string;
  size?: "default" | "small";
}

const Spinner = ({ title = "", size = "default" }: SpinnerProps) => {
  const isSmall = size === "small";

  return (
    <div
      title={title}
      className={`
        flex justify-center items-center relative z-[5]
        ${isSmall ? "scale-75" : ""}
      `}
    >
      {/* Large ring – clockwise */}
      <div
        className={`
          w-8 h-8 border-2 border-primary border-l-transparent border-t-transparent
          rounded-full animate-spin
        `}
        style={{ animation: "spin 1s linear infinite" }}
      />

      {/* Small ring – counter-clockwise, absolute positioned */}
      <div
        className={`
          absolute w-5 h-5 border-2 border-primary
          border-r-transparent border-b-transparent rounded-full top-1/2 left-1/2
          -translate-x-1/2 -translate-y-1/2
          animate-spin-reverse
        `}
        style={{ animation: "spinReverse 1s linear infinite" }}
      />
    </div>
  );
};

export default Spinner;