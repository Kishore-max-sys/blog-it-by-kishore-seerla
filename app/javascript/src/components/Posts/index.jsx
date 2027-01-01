import React from "react";

import List from "./List";

import { PageTitle } from "../commons";

const Posts = () => (
  <div className="ml-12 mt-8 flex flex-col">
    <PageTitle title="Blog posts" />
    <List />
  </div>
);

export default Posts;
