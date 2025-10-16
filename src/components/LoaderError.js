import React from "react";

function LoaderError({ loading, error }) {
  if (loading) return <div className="state loading">Loading...</div>;
  if (error) return <div className="state error">{error}</div>;
  return null;
}

export default LoaderError;
