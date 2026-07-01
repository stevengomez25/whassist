"use client";
import Lottie from "lottie-react";
import pipelineData from "@/../public/assets/pipeline.json"; // O impórtalo directamente

export function PipelineAnimation() {
  return (
    <div className="w-140 opacity-60 hover:opacity-100 transition-opacity duration-700">
      <Lottie 
        animationData={pipelineData} 
        loop={true} 
        autoplay={true}
        rendererSettings={{ preserveAspectRatio: "xMidYMid slice" }}
      />
    </div>
  );
}