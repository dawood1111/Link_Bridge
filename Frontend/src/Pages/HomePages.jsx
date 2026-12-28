import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaPlus } from "react-icons/fa";
import { Feed } from "../Component/HomePage/Feed";
import { NotificationsSection } from "../Component/HomePage/NotificationsSection";
import { PostForm } from "../Component/HomePage/PostForm";
import { primaryButton } from "../Component/ui";
import { OpenModal } from "../Redux/Slices/ModalSlice";

export function HomePages() {
  const dispatch = useDispatch();
  const posts = useSelector((state) => state.feed.GetData);
  const { Item } = useSelector((state) => state.modal);
  const [category, setCategory] = useState("");

  // The filter lists only the categories that are really used.
  const categories = [...new Set(posts.map((post) => post.projectCategory))];

  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_21rem] gap-8 items-start">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl">Find projects</h1>
          <button
            type="button"
            className={primaryButton}
            onClick={() => dispatch(OpenModal("CreatePost"))}
          >
            <FaPlus aria-hidden="true" /> Post a project
          </button>
        </div>
        {categories.length > 1 && (
          <div role="group" aria-label="Category" className="flex flex-wrap gap-2 mt-5">
            {["", ...categories].map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={category === name}
                onClick={() => setCategory(name)}
                className={`min-h-11 px-4 rounded-lg font-medium ${category === name ? "bg-ink text-white" : "bg-white hover:bg-line"}`}
              >
                {name || "All"}
              </button>
            ))}
          </div>
        )}
        <Feed
          data={category ? posts.filter((post) => post.projectCategory === category) : posts}
        />
      </div>
      <div className="hidden lg:block sticky top-26">
        <NotificationsSection />
      </div>
      {Item === "CreatePost" && <PostForm />}
    </div>
  );
}
