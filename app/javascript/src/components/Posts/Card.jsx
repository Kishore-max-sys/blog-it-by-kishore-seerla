import React from "react";

import { Typography } from "@bigbinary/neetoui";

import { formatDate } from "../../utils/date";

const Card = ({ title, description, created_at }) => (
  <div className="mt-6 flex flex-col gap-2 border-b border-b-gray-300 pb-3">
    <Typography className="mb-1" style="h3">
      {title}
    </Typography>
    <Typography className="text-ellipsis leading-none">
      {description}
    </Typography>
    <Typography className="text-gray-600" style="nano">
      {formatDate(created_at)}
    </Typography>
  </div>
);

export default Card;
