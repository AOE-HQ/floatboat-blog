import type { Metadata } from "next";
import { VideoLanding } from "@/components/code-to-video/video-landing";

const title = "Code to Video: Create Editable Videos with AI｜Floatboat",
  description =
    "Use Floatboat to turn screenshots and data into videos with AI-generated code. Adjust timing, text and camera moves, render an MP4 and keep the source.",
  image = "https://floatboat.ai/blog/videos/code-to-video/cover.jpg";
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    title,
    description,
    locale: "en_US",
    images: [
      {
        url: image,
        width: 1200,
        height: 630,
        alt: "Copper coils and a plasma ring rendered with code",
      },
    ],
    url: "https://floatboat.ai/code-to-video",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
  alternates: {
    canonical: "https://floatboat.ai/code-to-video",
    languages: {
      "x-default": "https://floatboat.ai/code-to-video",
      en: "https://floatboat.ai/code-to-video",
      zh: "https://floatboat.ai/zh/code-to-video",
    },
  },
};

export default function Page() {
  return <VideoLanding zh={false} />;
}
