import React from "react";

import { Sidebar } from "./commons";
import Posts from "./Posts";

const Dashboard = () => (
  <div className="font-inter flex">
    <Sidebar />
    <Posts />
  </div>
);

export default Dashboard;
