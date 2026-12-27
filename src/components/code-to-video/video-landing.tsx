import { Breadcrumb } from "@/components/marketing/breadcrumb";
import { FaqBand } from "@/components/faq-band";
import { FinalCta } from "@/components/final-cta";
import { MotionPage } from "./motion-page";
import s from "./motion.module.css";
export function VideoLanding({ zh }: { zh: boolean }) {
  const items = (
    zh
      ? [
          [
            "什么是 Code to Video？",
            "编程模型把分镜写成代码，渲染器按时间轴生成画面。修改数据、文字或动作时，可以保留其余场景。",
          ],
          [
            "如何为视频选择编程模型？",
            "产品界面和动态图形先看动效分，叙事视频看短片分，按参考图重建场景看 Blender 复刻分。MiniMax M4 的对战数据收录在 Intelligence 标签页。",
          ],
          [
            "页面里的视频是各模型的实测结果吗？",
            "这些是为本页单独制作的代码动画。对比表引用第三方盲评，示例用来展示调整一个参数会怎样改变画面。",
          ],
          [
            "应该用 Remotion 还是 HyperFrames？",
            "已有 React 组件或需要逐帧控制时可用 Remotion。已有 HTML 和 CSS 界面时，可从 HyperFrames 开始。",
          ],
          [
            "如何导出 MP4？",
            "把素材带到 Floatboat 桌面端，选择账号可用的模型，让它检查渲染依赖、提供源码和导出命令。预览后，用项目配置的渲染器输出 MP4。",
          ],
        ]
      : [
          [
            "What is code to video?",
            "A coding model turns your brief into scene code. A renderer draws the frames on a timeline. Change a label, data point or movement while keeping the rest of the scene intact.",
          ],
          [
            "Which coding model should I use for video?",
            "For UI animation, compare Motion scores. For narrative work, check Films. For matching a reference scene, use Blender recreation. The Intelligence tab includes MiniMax M4.",
          ],
          [
            "Are these examples model benchmark runs?",
            "We made the animations specifically for this page to show how one edit changes a scene. The benchmark tables use independent public voting data.",
          ],
          [
            "Should I use Remotion or HyperFrames?",
            "Use Remotion for React components and frame-by-frame timing. Start with HyperFrames when you have an existing HTML and CSS layout.",
          ],
          [
            "How do I export an MP4?",
            "Add your assets in Floatboat Desktop. Pick an available model and ask it to check dependencies, provide source files and write the render command. Preview the result and export with the project’s renderer.",
          ],
        ]
  ).map(([question, answer]) => ({ question, answer }));
  return (
    <>
      <div className={s.trail}>
        <Breadcrumb
          label={zh ? "面包屑导航" : "Breadcrumb"}
          items={[
            { label: zh ? "首页" : "Home", href: zh ? "/zh" : "/" },
            {
              label: "Code to Video",
              href: zh ? "/zh/code-to-video" : "/code-to-video",
            },
          ]}
        />
      </div>
      <MotionPage zh={zh} />
      <div className={s.ending}>
        <div className={s.questions}>
          <FaqBand
            locale={zh ? "zh" : "en"}
            title={zh ? "代码生成视频常见问题" : "Code-to-video FAQ"}
            items={items}
          />
        </div>
        <FinalCta
          title={
            zh ? "用自己的素材做第一支视频" : "Make your first video with code"
          }
          description={
            zh
              ? "在 Floatboat 桌面端加入你的截图或数据，从一个可以随时修改的镜头开始。"
              : "Add your screenshots or data in Floatboat Desktop, and build a scene you can keep editing."
          }
          primary={{
            label: zh ? "下载 Floatboat" : "Download Floatboat",
            href:
              "https://floatboat.ai" +
              (zh ? "/zh" : "") +
              "/download/success?from=landing&download_placement=code_to_video&download_entry_point=final_cta",
          }}
        />
      </div>
    </>
  );
}
