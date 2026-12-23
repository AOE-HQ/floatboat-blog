"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Benchmark } from "./benchmark";
import s from "./motion.module.css";

const root = "/blog/videos/code-to-video/";
const reels = [
  ["fusion", "Fusion", "聚变"],
  ["calibre", "Calibre", "机芯"],
  ["horizon", "Earthrise", "地平线"],
];
const families = [
  ["Claude", "claude-color"],
  ["GPT", "openai"],
  ["MiniMax", "minimax-color"],
  ["Gemini", "gemini-color"],
  ["DeepSeek", "deepseek-color"],
  ["Kimi", "kimi-color"],
  ["GLM", "zhipu-color"],
  ["Qwen", "qwen-color"],
];
const examples = [
  [
    "board",
    "Task management",
    "任务管理",
    "Product demo videos",
    "产品演示视频",
    "Drag a task from In review to Done. Watch the counters update and the checkmark appear. Delay the drag by 0.75 seconds to give viewers time to read the card.",
    "把任务从审核中拖到已完成，两列计数随之更新，卡片显示勾选标记。第二版延迟 0.75 秒开始拖动，让观众看清任务。",
    "Delayed",
    "延迟拖动",
    "Original",
    "原版",
  ],
  [
    "elevation",
    "Elevation threshold",
    "高程阈值",
    "Animated data visualization",
    "数据可视化动画",
    "A scan sweeps over 82 profiles of a simulated landscape. Raise the threshold from 0.41 to 0.65 and only the highest ridges stay orange.",
    "扫描线扫过 82 条模拟地形剖面。将归一化高程阈值从 0.41 提高到 0.65，只有更高的山脊保留橙色。",
    "0.65",
    "0.65",
    "0.41",
    "0.41",
  ],
  [
    "orbitstudy",
    "Orbital mechanics",
    "轨道力学",
    "Science explainer videos",
    "科学原理讲解视频",
    "Two stars orbit a shared center of mass. Give the gold star three times the mass of the blue star and watch its path shrink. Each loop shows one orbit.",
    "两颗恒星绕共同质心旋转。金色恒星质量变为蓝色的三倍后，轨道半径缩小。每次循环均展示一个周期。",
    "3 ∶ 1",
    "3 ∶ 1",
    "1 ∶ 1",
    "1 ∶ 1",
  ],
  [
    "aperture",
    "Lens design",
    "镜头设计",
    "Camera lens animation",
    "镜头光圈产品动画",
    "Follow nine aperture blades beneath coated glass. Narrow the opening and compare the overlap of the blades under the same moving reflection.",
    "透过镀膜玻璃观察九片光圈叶片。缩小开口，对比相同反光下叶片的重叠变化。",
    "Narrow",
    "小光圈",
    "Wide",
    "大光圈",
  ],
];
function Clip({
  file,
  label,
  zh,
  hero = false,
  suspended = false,
  next,
}: {
  file: string;
  label: string;
  zh: boolean;
  hero?: boolean;
  suspended?: boolean;
  next?: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const time = useRef(0);
  const [failed, setFailed] = useState("");
  const [manual, setManual] = useState(false);
  useEffect(() => {
    const v = ref.current!;
    let visible = false;
    let active = true;
    const restore = () => {
      if (
        !hero &&
        time.current > 0 &&
        Number.isFinite(v.duration) &&
        v.duration > 0
      )
        v.currentTime = time.current % v.duration;
    };
    v.addEventListener("loadedmetadata", restore);
    if (!hero && time.current > 0 && !v.hasAttribute("src")) {
      // A paused comparison still needs the target frame, even with preload="none".
      v.preload = "auto";
      v.src = root + file + ".mp4";
      v.load();
    }
    const update = () => {
      if (visible && !document.hidden && !paused && !suspended) {
        if (!v.hasAttribute("src")) v.src = root + file + ".mp4";
        v.play().catch((e) => {
          if (active && e.name !== "AbortError") setPaused(true);
        });
      } else v.pause();
    };
    // Restrict playback to a band around the center so adjacent scenes don't compete.
    let io: IntersectionObserver;
    const observe = () => {
      io?.disconnect();
      const margin = manual
        ? 0
        : Math.max(0, Math.floor(window.innerHeight / 2) - 100);
      io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          update();
        },
        { rootMargin: `-${margin}px 0px` },
      );
      io.observe(v);
    };
    observe();
    window.addEventListener("resize", observe);
    document.addEventListener("visibilitychange", update);
    return () => {
      active = false;
      if (!hero && v.readyState >= 1) time.current = v.currentTime;
      v.removeEventListener("loadedmetadata", restore);
      window.removeEventListener("resize", observe);
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
      v.pause();
    };
  }, [paused, file, hero, manual, suspended]);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () =>
      setPaused(
        media.matches ||
          !!(navigator as Navigator & { connection?: { saveData: boolean } })
            .connection?.saveData,
      );
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  return (
    <>
      <video
        key={file}
        className={hero ? s.back : s.demo}
        ref={ref}
        muted
        playsInline
        preload="none"
        poster={root + file + ".webp"}
        aria-label={label}
        loop={!next}
        onEnded={next}
        onError={() => {
          setFailed(file);
          setPaused(true);
        }}
      />
      {failed === file && (
        <span className={s.error} role="status">
          {zh ? "加载失败，请重试" : "Playback failed. Retry"}
        </span>
      )}
      <button
        className={s.pause}
        onClick={() => {
          setManual(true);
          if (failed === file) {
            setFailed("");
            ref.current?.load();
            setPaused(false);
          } else setPaused(!paused);
        }}
        aria-label={
          (paused ? (zh ? "播放" : "Play ") : zh ? "暂停" : "Pause ") + label
        }
      >
        <svg viewBox="0 0 20 20" width="17" fill="currentColor" aria-hidden>
          <path
            d={paused ? "M5 3L17 10L5 17Z" : "M5 3H8V17H5ZM12 3H15V17H12Z"}
          />
        </svg>
      </button>
    </>
  );
}

function Example({ index, zh }: { index: number; zh: boolean }) {
  const [alt, change] = useState(0);
  const row = examples[index];
  return (
    <article id={row[0]} className={s.row}>
      <div className={s.words}>
        <p className={s.tag}>
          0{index + 1} &nbsp; / &nbsp; {row[zh ? 2 : 1]}
        </p>
        <h3>{row[zh ? 4 : 3]}</h3>
        <p>{row[zh ? 6 : 5]}</p>
      </div>
      <div className={s.frame}>
        <Clip zh={zh} file={row[0] + alt} label={row[zh ? 2 : 1]} />
        <div className={s.edits}>
          {[row[zh ? 10 : 9], row[zh ? 8 : 7]].map((name, i) => (
            <button
              key={name}
              aria-pressed={i === alt}
              onClick={() => change(i)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}

export function MotionPage({ zh }: { zh: boolean }) {
  const [slide, show] = useState(0);
  const [locked, lock] = useState(false);
  const [watching, watch] = useState(false);
  const player = useRef<HTMLDialogElement>(null);
  const prefix = zh ? "/zh" : "";
  const download =
    "https://floatboat.ai" +
    prefix +
    "/download/success?from=landing&download_placement=code_to_video&download_entry_point=motion";
  const reel = reels[slide];
  return (
    <div className={s.page}>
      <section className={s.hero}>
        <Clip
          hero
          suspended={watching}
          file={reel[0]}
          zh={zh}
          label={reel[zh ? 2 : 1]}
          next={
            locked || watching
              ? undefined
              : () => show((i) => (i + 1) % reels.length)
          }
        />
        <div className={s.center}>
          <h1>
            {zh ? (
              <>
                代码生成<i>视频</i>
              </>
            ) : (
              <>
                Code to <i>Video</i>
              </>
            )}
          </h1>
          <p>
            <span>
              {zh
                ? "把截图或数据交给 Floatboat，描述你想要的画面，让 AI 用代码生成视频。"
                : "Describe a scene in Floatboat and let AI turn your screenshots and data into video with code."}
            </span>{" "}
            <span>
              {zh
                ? "预览后，单独调整节奏、字幕和运镜，导出视频并保留可编辑的源码。"
                : "Preview each shot, adjust timing, captions and camera moves, then export and keep the source."}
            </span>
          </p>
          <ul
            className={s.families}
            aria-label={zh ? "编程模型" : "Coding models"}
          >
            {families.map(([name, icon]) => (
              <li key={name}>
                <Image
                  src={"/blog/brand/motion/" + icon + ".svg"}
                  alt=""
                  width={21}
                  height={21}
                  unoptimized
                  className={icon === "openai" ? s.whiteIcon : undefined}
                />
                {name}
              </li>
            ))}
          </ul>
          <div className={s.actions}>
            <a href={download}>
              <span className={s.sail} aria-hidden />
              {zh ? "下载 Floatboat" : "Download Floatboat"}
              <span aria-hidden>↓</span>
            </a>
          </div>
          <dialog
            ref={player}
            className={s.player}
            aria-label={reel[zh ? 2 : 1]}
            onClose={() => watch(false)}
          >
            <button onClick={() => player.current?.close()}>
              {zh ? "关闭" : "Close"} ×
            </button>
            {watching && (
              <video
                muted
                autoPlay={
                  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
                }
                loop
                playsInline
                controls
                src={root + reel[0] + ".mp4"}
                aria-label={reel[zh ? 2 : 1]}
              />
            )}
          </dialog>
        </div>
        <button
          className={s.watch}
          aria-label={zh ? "看原片" : "Watch film"}
          title={zh ? "看原片" : "Watch film"}
          aria-haspopup="dialog"
          onClick={() => {
            watch(true);
            player.current?.showModal();
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            aria-hidden
          >
            <path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5" />
            <path d="m10 9 5 3-5 3z" fill="currentColor" />
          </svg>
        </button>
        <div className={s.reels}>
          {reels.map(([id, en, cn], i) => (
            <button
              key={id}
              aria-pressed={slide === i}
              onClick={() => {
                show(i);
                lock(true);
              }}
            >
              <span>0{i + 1}</span> {zh ? cn : en}
            </button>
          ))}
          {locked && (
            <button
              className={s.auto}
              onClick={() => {
                lock(false);
              }}
            >
              {zh ? "轮播" : "Auto"} ↻
            </button>
          )}
        </div>
      </section>
      <section className={s.why}>
        <h2>
          {zh
            ? "为什么用 Floatboat 生成视频？"
            : "Why use Floatboat for code to video?"}
        </h2>
        <div className={s.benefits}>
          {(zh
            ? [
                ["选择编程模型", "按账号可用范围，换个模型试同一份分镜。"],
                ["复用本地素材", "把截图、数据和品牌素材放在同一个桌面项目。"],
                ["精确修改画面", "让模型只改一个变量，比如色调或光圈半径。"],
                [
                  "保留可编辑源码",
                  "把场景和渲染命令留在项目里，方便下一次改稿。",
                ],
              ]
            : [
                [
                  "Choose a coding model",
                  "Try the same brief with models available on your plan.",
                ],
                [
                  "Bring your own assets",
                  "Keep screenshots, data and brand files in one desktop project.",
                ],
                [
                  "Edit one parameter",
                  "Ask the agent to change a color or aperture radius while preserving timing.",
                ],
                [
                  "Keep the source",
                  "Save the scene and render command for your next revision.",
                ],
              ]
          ).map(([title, copy], i) => (
            <div key={title}>
              <small>0{i + 1}</small>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </section>
      <section className={s.types}>
        <h2>
          {zh
            ? "用 Floatboat 可以做哪些视频？"
            : "What videos can you make with Floatboat?"}
        </h2>
        <p>
          {zh
            ? "切换每段动画的两个版本，看看如何只改拖动时间、数据阈值或光圈大小，保留其余画面。"
            : "Switch between two edits of each scene. See how a single code change can delay a drag, highlight a peak or narrow a camera aperture."}
        </p>
        {examples.map(([id], i) => (
          <Example key={id} index={i} zh={zh} />
        ))}
      </section>
      <Benchmark zh={zh} />
      <section className={s.guide}>
        <h2>
          {zh
            ? "如何在 Floatboat 中用代码生成视频"
            : "How to make a video with code in Floatboat"}
        </h2>
        <div>
          {(zh
            ? [
                [
                  "01   准备视频素材",
                  "在 Floatboat 桌面端添加截图或数据，说明画面内容和时长。",
                ],
                [
                  "02   生成动画场景代码",
                  "选择当前账号可用的编程模型，让它先检查渲染环境，再写出可编辑的场景。",
                ],
                [
                  "03   渲染视频并调整画面",
                  "预览首稿，调整一个参数。确认后用工程所需的渲染器导出，保存源码和素材。",
                ],
              ]
            : [
                [
                  "01   Gather your assets",
                  "Add screenshots or data in Floatboat Desktop and describe the scene and its duration.",
                ],
                [
                  "02   Generate scene code",
                  "Pick a coding model available on your plan. Ask it to check local dependencies and write an editable scene.",
                ],
                [
                  "03   Render and edit the video",
                  "Change one parameter, check the result, then export with the project’s renderer. Keep the source and assets.",
                ],
              ]
          ).map(([title, body]) => (
            <section key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </section>
          ))}
        </div>
      </section>
      <section className={s.skills}>
        <h2>
          {zh
            ? "用 Remotion 或 HyperFrames 制作视频"
            : "Build video scenes with Remotion or HyperFrames"}
        </h2>
        <div>
          <article>
            <h3>
              <a href={prefix + "/skills-marketplace/remotion-dev"}>
                Remotion ↗
              </a>
            </h3>
            <p>
              {zh
                ? "用 React 组件定义场景，按帧控制节奏。适合数据动画和需要多次改稿的产品演示。"
                : "Build scenes with React components and control timing by frame. Start here for data animations and repeatable product demos."}
            </p>
          </article>
          <article>
            <h3>
              <a href={prefix + "/skills-marketplace/heygen-com/hyperframes"}>
                HyperFrames ↗
              </a>
            </h3>
            <p>
              {zh
                ? "用 HTML 和 CSS 编排动效。适合把现成的网页布局、字体和样式带入视频。"
                : "Animate HTML and CSS layouts. Start here when you want to reuse a web interface, typography or an existing stylesheet."}
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
