import React, { useEffect, useState } from "react";

import Logger from "js-logger";
import { isNil, isEmpty, either } from "ramda";

import { PageLoader, Sidebar } from "./commons";

import postsApi from "../apis/posts";

const Dashboard = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      const {
        data: { posts },
      } = await postsApi.fetch();
      setPosts(posts);
    } catch (error) {
      Logger.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (isLoading) {
    return (
      <div className="h-screen w-screen">
        <PageLoader />
      </div>
    );
  }

  if (either(isNil, isEmpty)(posts)) {
    return (
      <h1 className="my-5 text-center text-xl leading-5">
        You have not created or been assigned any tasks 🥳
      </h1>
    );
  }

  return (
    <div>
      <Sidebar />
      <div>
        {posts.map(post => (
          <div key={post.id}>
            <div>{post.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
