"use client";

import { TemplateType } from "@/context/ResumeContext";

interface TemplateThumbnailProps {
  template: TemplateType;
  isActive: boolean;
  onClick: () => void;
}

export default function TemplateThumbnail({ template, isActive, onClick }: TemplateThumbnailProps) {
  const getThumbnailContent = () => {
    switch (template) {
      case "classic":
        return (
          <div className="w-full h-full bg-white p-2 space-y-2">
            {/* Classic: Single column with horizontal rules */}
            <div className="h-3 w-3/4 bg-neutral-800 rounded" />
            <div className="h-1.5 w-full bg-neutral-300" />
            <div className="space-y-1.5 pt-1">
              <div className="h-2 w-1/3 bg-neutral-600 rounded" />
              <div className="h-1.5 w-full bg-neutral-200 rounded" />
              <div className="h-1.5 w-full bg-neutral-200 rounded" />
              <div className="h-2 w-1/4 bg-neutral-600 rounded mt-2" />
              <div className="h-1.5 w-full bg-neutral-200 rounded" />
              <div className="h-1.5 w-full bg-neutral-200 rounded" />
            </div>
          </div>
        );
      
      case "modern":
        return (
          <div className="w-full h-full flex">
            {/* Modern: Left sidebar */}
            <div className="w-1/3 h-full bg-neutral-700 p-1.5 space-y-1">
              <div className="h-2 w-full bg-white/20 rounded" />
              <div className="h-1 w-full bg-white/10 rounded" />
              <div className="h-1 w-full bg-white/10 rounded" />
              <div className="h-2 w-full bg-white/20 rounded mt-2" />
              <div className="h-1 w-full bg-white/10 rounded" />
              <div className="h-1 w-full bg-white/10 rounded" />
            </div>
            {/* Modern: Right content */}
            <div className="w-2/3 h-full bg-white p-1.5 space-y-1">
              <div className="h-2 w-3/4 bg-neutral-800 rounded" />
              <div className="h-1 w-full bg-neutral-200 rounded" />
              <div className="h-1 w-full bg-neutral-200 rounded" />
              <div className="h-2 w-1/3 bg-neutral-700 rounded mt-1" />
              <div className="h-1 w-full bg-neutral-200 rounded" />
            </div>
          </div>
        );
      
      case "minimal":
        return (
          <div className="w-full h-full bg-white p-2 space-y-2">
            {/* Minimal: Clean with whitespace */}
            <div className="h-3 w-3/4 bg-neutral-900 rounded" />
            <div className="h-px w-full bg-transparent" />
            <div className="space-y-2 pt-2">
              <div className="h-2 w-1/3 bg-neutral-700 rounded" />
              <div className="h-1.5 w-full bg-neutral-100 rounded" />
              <div className="h-1.5 w-full bg-neutral-100 rounded" />
              <div className="h-2 w-1/4 bg-neutral-700 rounded mt-3" />
              <div className="h-1.5 w-full bg-neutral-100 rounded" />
              <div className="h-1.5 w-full bg-neutral-100 rounded" />
            </div>
          </div>
        );
    }
  };

  return (
    <button
      onClick={onClick}
      className={`relative group transition-all duration-200 ${
        isActive 
          ? "ring-2 ring-blue-500 shadow-lg scale-105" 
          : "hover:scale-102 hover:shadow-md"
      }`}
    >
      <div className="w-[120px] h-[90px] border-2 rounded-lg overflow-hidden bg-neutral-50">
        {getThumbnailContent()}
      </div>
      
      {/* Label */}
      <div className="mt-2 text-center">
        <p className={`text-xs font-medium capitalize ${
          isActive ? "text-blue-600" : "text-neutral-600"
        }`}>
          {template}
        </p>
      </div>

      {/* Checkmark overlay for active state */}
      {isActive && (
        <div className="absolute top-1 right-1 bg-blue-500 text-white rounded-full p-0.5 shadow-sm">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </button>
  );
}
