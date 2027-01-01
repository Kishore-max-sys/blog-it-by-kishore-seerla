import React from "react";

import { Book } from "@bigbinary/neeto-icons";
import { Button } from "@bigbinary/neetoui";

const Sidebar = () => (
  <div className="h-screen border-r border-r-gray-300">
    <Button className="m-2" icon={Book} style="text" />
  </div>
);
export default Sidebar;
