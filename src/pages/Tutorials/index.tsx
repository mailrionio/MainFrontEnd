import usePageMetadata from "@/components/UsePageMetadata";
import GeneralModal from "@/components/GeneralModal";
import PageHeader from "@/components/PageHeader";
import Button from "@/components/Button";
import { truncateText } from "@/helpers";
import { useState } from "react";

interface vidProps {
  id: number;
  title: string;
  description: string;
  thumb: string;
  video: string;
}

const tutorialsData: vidProps[] = [
  {
    id: 1,
    title: "How to create a design content",
    description:
      "This is a tutorial on how to create a design content using React.",
    thumb:
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
    video: "https://www.youtube.com/embed/UV8y80Zyrmw?si=8XVb4ts_Pgj88FbW",
  },
  {
    id: 2,
    title: "Adding leads to your custom list",
    description:
      "This is a tutorial on how to add leads to your custom list using Vue.js.",
    thumb:
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerMeltdowns.jpg",
    video: "https://www.youtube.com/embed/_qRQgorg4LU?si=I3EFllw5RDHOYdwV",
  },
  {
    id: 3,
    title: "Configuring your MX records",
    description:
      "This is a tutorial on how to configure your MX records on mailrion domain",
    thumb:
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",

    video: "https://www.youtube.com/embed/QZdkX4_9Fng?si=E9Klw2k5GVWxrPsZ",
  },
  {
    id: 4,
    description: "The first Blender Open Movie from 2006",
    video:
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    thumb:
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg",
    title: "Elephant Dream",
  },
  {
    id: 5,
    description:
      "Introducing Chromecast. The easiest way to enjoy online video and music on your TV—for when Batman's escapes aren't quite big enough. For $35. Learn how to use Chromecast with Google Play Movies and more at google.com/chromecast.",
    video:
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",

    thumb:
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerEscapes.jpg",
    title: "For Bigger Escape",
  },
];

const Tutorials = () => {
  usePageMetadata({
    title: "Tutorials",
    description:
      "Use our carefully crafted tutorials to learn how to use our products.",
  });
  const [playViDetails, setPlayViDetails] = useState<vidProps>({} as vidProps);
  const [showPlayVidModal, setShowPlayVidModal] = useState(false);

  const detectVideoType = (url: string) => {
    if (url.match(/\.(mp4|webm|ogg|mov|avi)$/)) {
      return "video-link";
    } else return "unknown";
  };

  function PlayvideoModal() {
    return (
      <GeneralModal
        width="1000px"
        height="620px"
        title={playViDetails.title}
        subTitle={truncateText(playViDetails.description, 151)}
        handleClose={() => {
          setPlayViDetails({} as vidProps);
          setShowPlayVidModal(false);
        }}
      >
        {detectVideoType(playViDetails.video) === "video-link" ? (
          <video
            className="w-full h-[83vh] sm:h-[50vh] rounded-lg"
            controls
            autoPlay
            src={playViDetails.video}
          />
        ) : (
          <iframe
            className="w-full h-[83vh] sm:h-[50vh] rounded-lg"
            src={playViDetails.video}
            title="Tutorial video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        )}
      </GeneralModal>
    );
  }

  return (
    <div className="h-[calc(100dvh-80px)] mt-20 px-4 sm:px-6 lg:px-8 py-8 overflow-auto bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      <PageHeader title="Tutorials" useBackArrow backLink={-1} />
      {showPlayVidModal && <PlayvideoModal />}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {tutorialsData.map((tutorial) => (
          <div
            key={tutorial.id}
            className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-3 mb-5 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all rounded-2xl"
          >
            <h4 className="text-base font-semibold text-gray-800 dark:text-gray-100">
              {tutorial.title}
            </h4>
            <div className="relative w-full h-[150px] sm:w-full sm:h-[200px] mt-2 group">
              <img
                src={tutorial.thumb}
                alt={tutorial.title}
                className="w-full h-full object-cover rounded-md"
              />
              <div className="absolute inset-0 w-full h-full bg-gray-100 dark:bg-gray-900 bg-opacity-80 hidden group-hover:flex justify-center items-center p-2 overflow-auto transition-all">
                <p className="text-center text-gray-800 dark:text-gray-100 text-sm font-semibold">
                  {tutorial.description}
                </p>
              </div>
            </div>
            <div className="flex justify-center">
              <Button
                text="Play tutorial"
                className="px-6"
                arrIcon
                onClick={() => {
                  setPlayViDetails(tutorial);
                  setShowPlayVidModal(true);
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tutorials;
