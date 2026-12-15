"use client";
import React from "react";

function Error({ error, retry }) {
  return (
    <div className="error_cont">
      <h2>{error.message}</h2>
      <button onClick={() => retry()}>try again</button>
    </div>
  );
}

export default Error;
