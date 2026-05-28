import { Editor } from "grapesjs";
import {
  testimonialsContent1,
  testimonialsContent2,
  testimonialsContent3,
} from "./content";
import {
  testimonialsMedia1,
  testimonialsMedia2,
  testimonialsMedia3,
} from "./media";

const category = "Testimonials";

export const testimonialsBlockManager = (editor: Editor) => {
  editor.BlockManager.add("testimonials-1", {
    label: "Testimonial 1",
    category,
    media: testimonialsMedia1,
    content: testimonialsContent1,
  });

  editor.BlockManager.add("testimonials-2", {
    label: "Testimonial 2",
    category,
    media: testimonialsMedia2,
    content: testimonialsContent2,
  });

  editor.BlockManager.add("testimonials-3", {
    label: "Testimonial 3",
    category,
    media: testimonialsMedia3,
    content: testimonialsContent3,
  });
};
