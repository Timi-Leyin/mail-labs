"use client";

import React from "react";
import EditorHeader from "@/components/editor/editor-header";
import BlockPalette from "@/components/editor/block-palette";
import EmailCanvas from "@/components/editor/email-canvas";
import PropertiesPanel from "@/components/editor/properties-panel";
import AnimationKeyframePanel from "@/components/editor/animation-keyframe-panel";

export default function EditorPage() {
  return (
    <div className="landing-page flex h-screen flex-col overflow-hidden">
      <EditorHeader />
      <div className="flex flex-1 min-h-0">
        <BlockPalette />
        <EmailCanvas />
        <PropertiesPanel />
      </div>
      <AnimationKeyframePanel />
    </div>
  );
}
