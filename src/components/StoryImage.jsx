"use client";

import { useState } from "react";

// 대표 이미지. 없거나 로드 실패 시 회색 자리표시.
export default function StoryImage({ src, alt = "", className = "", eager = false }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`flex items-center justify-center bg-gray-100 text-xs font-bold uppercase tracking-widest text-gray-300 ${className}`}>
        AI Insight Korea
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
