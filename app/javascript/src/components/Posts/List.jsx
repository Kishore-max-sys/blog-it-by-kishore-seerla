import React, { useState, useEffect } from "react";

import Logger from "js-logger";
import { either, isNil, isEmpty } from "ramda";

import Card from "./Card";

import postsApi from "../../apis/posts";
import { PageLoader } from "../commons";

const List = () => {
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
        No posts yet. Create your first blog post to get started!
      </h1>
    );
  }

  return (
    <div>
      {posts.map(post => (
        <Card key={post.id} {...post} />
      ))}
    </div>
  );
};

export default List;
