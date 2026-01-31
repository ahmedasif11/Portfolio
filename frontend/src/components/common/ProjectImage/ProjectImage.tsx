"use client";

import { useState } from "react";
import Image from "next/image";
import ProjectPlaceholder from "../ProjectPlaceholder";

interface ProjectImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
  sizes?: string;
}

export default function ProjectImage({
  src,
  alt,
  title,
  className,
  sizes = "(max-width: 768px) 100vw, 672px",
}: ProjectImageProps) {
  const [error, setError] = useState(false);

  if (error) return <ProjectPlaceholder title={title} />;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className={className}
      sizes={sizes}
      unoptimized
      onError={() => setError(true)}
    />
  );
}
