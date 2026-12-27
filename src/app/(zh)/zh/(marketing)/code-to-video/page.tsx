import type { Metadata } from "next";
import { VideoLanding } from "@/components/code-to-video/video-landing";

const title = "Code to Video：用 AI 编写代码，生成可编辑的视频｜Floatboat",
  description =
    "在 Floatboat 桌面端描述分镜，添加截图或数据，让 AI 编写动画代码，制作产品演示、数据动画与科普视频。预览后可单独调整节奏、字幕和运镜，渲染导出 MP4 并保留源码。",
  image = "https://floatboat.ai/blog/videos/code-to-video/cover.jpg";
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    title,
    description,
    locale: "zh_CN",
    images: [
      {
        url: image,
        width: 1200,
        height: 630,
        alt: "代码渲染的铜绕组与等离子光束",
      },
    ],
    url: "https://floatboat.ai/zh/code-to-video",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
  alternates: {
    canonical: "https://floatboat.ai/zh/code-to-video",
    languages: {
      "x-default": "https://floatboat.ai/code-to-video",
      en: "https://floatboat.ai/code-to-video",
      zh: "https://floatboat.ai/zh/code-to-video",
    },
  },
};

export default function Page() {
  return <VideoLanding zh={true} />;
}
