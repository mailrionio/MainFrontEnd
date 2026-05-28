import usePageMetadata from "@/components/UsePageMetadata";
import notfoundImg from "./Illustration.png";
import Button from "@/components/Button";
import "./not-found.scss";

const NotFound = () => {
  usePageMetadata({
    title: "oops :), Page not found",
    description: "The page you are looking for does not exist",
  });

  return (
    <div className="flex flex-col items-center justify-center w-full h-screen text-gray-700 dark:text-gray-300">
      <h1 className="text-4xl font-semibold leading-[60px] tracking-[-1.28px]">
        Page not found
      </h1>
  
      <div className="w-auto h-60 my-4">
        <img
          src={notfoundImg}
          alt="404"
          className="w-full h-full object-contain"
        />
      </div>
  
      <h3 className="text-[36px] font-semibold leading-[60px] tracking-[-0.72px] text-primary">
        404 Error
      </h3>
  
      <p className="text-center my-2">
        Sorry, the page you are looking for doesn’t exist or has been removed.
      </p>
  
      <Button to={-1} text="Go back" />
    </div>
  );  
};

export default NotFound;
