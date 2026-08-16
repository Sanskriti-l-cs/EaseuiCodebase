

import React, { useState } from "react";

interface Props {}

const TooltipPage = (props: Props) => {
  const [showCode, setShowCode] = useState(false);

  return (
    <div className="min-h-screen text-black px-6 py-10">
      
      {/* Header */}
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <p className="text-sm text-blue-400 font-medium mb-2">
            COMPONENT
          </p>

          <h1 className="text-4xl font-bold mb-3">
            Tooltip
          </h1>

          <p className="text-slate-400 max-w-2xl">
            A tooltip displays additional information when the user
            hovers over an element.
          </p>
        </div>

        {/* Live Preview Card */}
        <div className="border border-gray-100  rounded-xl overflow-hidden bg-gray-200">
          
          {/* Card Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
            <div>
              <h2 className="font-semibold">Preview</h2>
              <p className="text-sm text-slate-500">
                Hover over the button
              </p>
            </div>

            <button
              onClick={() => setShowCode(!showCode)}
              className="px-4 py-2 text-sm rounded-lg bg-slate-300 hover:bg-slate-500 transition"
            >
              {showCode ? "<> Hide Code" : "<> View Code"}
            </button>
          </div>

          {/* Preview Area */}
          <div className="h-80 bg-gray-300 flex items-center justify-center">
            
            <div className="relative group">
              
              <button className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 transition">
                Hover Me
              </button>

              {/* Tooltip */}
              <div
                className="
                  absolute
                  bottom-full
                  left-1/2
                  -translate-x-1/2
                  mb-3
                  px-3
                  py-2
                  rounded-lg bg-gray-400
                  text-white
                  text-sm
                  whitespace-nowrap
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity
                  duration-200
                  pointer-events-none
                "
              >
                This is a tooltip!
              </div>

            </div>
          </div>

          {/* Code Section */}
          {showCode && (
            <div className="border-t border-slate-200 bg-slate-150">
              <div className="px-6 py-3 border-b border-gray-400">
                <span className="text-sm text-slate-600">
                  Tooltip.tsx
                </span>
              </div>

              <pre className="p-6 overflow-x-auto text-sm text-slate-700">
                <code>{`<div className="relative group">
              
              <button className="
              px-5 py-2.5 
              rounded-lg bg-blue-600 hover:bg-blue-700 
              transition
              ">
                Hover Me
              </button>
              
              <div
                className="
                  absolute
                  bottom-full left-1/2
                  -translate-x-1/2
                  mb-3 px-3 py-2
                  rounded-lg bg-gray-400
                  text-white
                  text-sm
                  whitespace-nowrap
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity
                  duration-200
                  pointer-events-none
                "
              >
                This is a tooltip!
              </div>

            </div>
          `}</code>
              </pre>
            </div>
          )}

        </div>

        {/* Explanation */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">
            How it works
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            <div className="p-5 rounded-xl border border-slate-200 bg-slate-100">
              <code className="text-blue-500">group</code>
              <p className="text-sm text-slate-600 mt-2">
                Creates a parent group whose hover state can control
                the tooltip.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-slate-100">
              <code className="text-blue-500">
                group-hover:opacity-100
              </code>
              <p className="text-sm text-slate-600 mt-2">
                Makes the tooltip visible when the parent is hovered.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-slate-100">
              <code className="text-blue-500">absolute</code>
              <p className="text-sm text-slate-600 mt-2">
                Positions the tooltip independently from the normal
                document flow.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-slate-100">
              <code className="text-blue-500">bottom-full</code>
              <p className="text-sm text-slate-600 mt-2">
                Places the tooltip above the button.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default TooltipPage;
