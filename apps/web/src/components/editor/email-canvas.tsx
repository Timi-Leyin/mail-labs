"use client";

import React from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

export default function EmailCanvas() {
  return (
    <div
      className="flex flex-1 overflow-hidden bg-[var(--landing-bg)] p-6"
      onContextMenu={(e) => e.preventDefault()}
    >
      <TransformWrapper
        minScale={0.4}
        maxScale={2}
        initialScale={0.85}
        wheel={{ step: 0.1 }}
        doubleClick={{ disabled: true }}
        pinch={{ step: 0.1 }}
        panning={{ velocityDisabled: true }}
      >
        <TransformComponent
          wrapperClass="w-full h-full"
          contentClass="flex items-center justify-center"
        >
          <div className="min-h-[1200px] min-w-[1200px] bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.04)_0,_transparent_60%)] flex items-center justify-center">
            <div className="w-full max-w-[600px] min-h-[520px] rounded-none border border-[var(--landing-border)] bg-white shadow-2xl">
              {/* Email-style content area - simulates inbox preview */}
              <div className="p-6 text-black">
                <div className="border-b border-gray-200 pb-4">
                  <h1 className="text-2xl font-semibold text-gray-900">
                    Your heading here
                  </h1>
                  <p className="mt-2 text-sm text-gray-500">Preview of your email</p>
                </div>
                <p className="mt-4 text-base leading-relaxed text-gray-700">
                  Drag blocks from the left to build your email. This area will show
                  your design as it would appear in the inbox.
                </p>
                <div className="mt-6 flex justify-center">
                  <span className="inline-flex items-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white">
                    Button
                  </span>
                </div>
              </div>
            </div>
          </div>
        </TransformComponent>
      </TransformWrapper>
    </div>
  );
}
