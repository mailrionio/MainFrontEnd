import { Editor } from "grapesjs";
import {
  blogContent1,
  blogContent2,
  blogContent3,
  blogContent4,
  blogContent5,
} from "./content";
import {
  blogBlockMedia1,
  blogBlockMedia2,
  blogBlockMedia3,
  blogBlockMedia4,
  blogBlockMedia5,
} from "./media";

const category = "Blog";

export const blogBlockManager = (editor: Editor) => {
  editor.BlockManager.add("blog-1", {
    label: "Blog 1",
    category,
    media: blogBlockMedia1,
    content: blogContent1,
  });

  editor.BlockManager.add("blog-2", {
    label: "Blog 2",
    category,
    media: blogBlockMedia2,
    content: blogContent2,
  });

  editor.BlockManager.add("blog-3", {
    label: "Blog 3",
    category,
    media: blogBlockMedia3,
    content: blogContent3,
  });

  editor.BlockManager.add("blog-4", {
    label: "Blog 4",
    category,
    media: blogBlockMedia4,
    content: blogContent4,
  });

  editor.BlockManager.add("blog-5", {
    label: "Blog 5",
    category,
    media: blogBlockMedia5,
    content: blogContent5,
  });
};
