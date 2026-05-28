import HeadingEffect from "@/components/TransitionEffects/Heading";
import Button from "@/components/Button";
import logoBrand from "./logo.webp";
import meshBg from "./mesh.webp";
import bgImg from "./bgimg.png";

const Home = () => {
  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement, Event>
  ) => {
    e.currentTarget.style.display = "none";
  };

  return (
    <>
      {/* Debug indicator */}
      <div className="fixed top-3 left-3 bg-red-600 text-white p-2 z-[9999]">
        Home Component Rendered Successfully!
      </div>

      <div
        className="flex items-center justify-between gap-5 w-full h-screen bg-primary 
        bg-no-repeat bg-center bg-cover dark:bg-gray-900"
        style={{
          backgroundImage: `url(${meshBg})`,
          backgroundColor: "#f8f9fa",
        }}
      >
        {/* Image Section (hidden on mobile) */}
        <div className="hidden md:flex items-center justify-center h-[600px] rounded-tr-[40px] rounded-br-[40px] shrink-0 w-1/2">
          <img
            src={bgImg}
            alt="bgimg"
            onError={handleImageError}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Text Section */}
        <div className="flex flex-col items-center w-full md:w-3/5 px-4 md:px-0 text-center">
          <div className="flex flex-col justify-center items-center">
            <div className="overflow-hidden">
              <HeadingEffect>
                <img
                  src={logoBrand}
                  alt="logo"
                  onError={handleImageError}
                  className="max-w-[200px] h-auto object-contain"
                />
              </HeadingEffect>
            </div>

            <p className="text-[#23155b] dark:text-gray-200 text-2xl md:text-[24px] font-poppins mt-8 mb-6 leading-[36px]">
              The right way to build and manage your business emails like a pro.
            </p>
          </div>

          <div className="mt-4">
            <Button to="/organizations" text="Take Me In" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
