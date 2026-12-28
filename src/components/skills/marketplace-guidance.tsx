import Link from "next/link";
import type { SkillLocale } from "@/lib/skills/featured-skills";
import type { getStoreCatalog } from "@/lib/skills/skill-categories";

type Entries = ReturnType<typeof getStoreCatalog>;
const frame = "mx-auto max-w-7xl px-5 sm:px-8";
const link = "underline underline-offset-4 decoration-black/35 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4";
const heading = "font-serif text-3xl tracking-tight sm:text-4xl";
const fal = "fal-ai-community/fal-video-generation";
const cli = "fal-ai-community/genmedia-cli";
const runway = "runwayml/runway-cli";
const ltx = "lightricks/ltx-desktop";
const path = (locale: SkillLocale, id: string) => (locale === "zh" ? "/zh" : "") + "/skills-marketplace/" + id;

function JumpLinks({locale, items}: {locale: SkillLocale; items: string[][]}) {
  return <nav aria-label={locale === "zh" ? "本页导航" : "On this page"} className="flex flex-wrap gap-x-6 gap-y-3 py-4 text-sm">
    {items.map(([id,label]) => <a key={id} className={link} href={"#" + id}>{label}</a>)}
  </nav>;
}

export function CategoryGuide({locale, entries, video}: {locale: SkillLocale; entries: Entries; video: boolean}) {
  const zh = locale === "zh";
  const skills = entries.filter(e => e.entryType === "skill").length;
  const projects = entries.length - skills;
  const rows = [
    [fal, zh ? "可上传的商品照片" : "Product still cleared for upload", zh ? "让 Agent 先查图生视频端点的输入要求。" : "Ask the agent to check the image-to-video endpoint’s required fields.", zh ? "确认素材可上传，再核对单次费用。" : "Clear the upload and the cost of one run."],
    [runway, zh ? "五秒文字脚本" : "Five-second brief", zh ? "在终端预检画幅和时长，保留请求正文。" : "Preview the ratio and duration in a terminal and keep the request body.", zh ? "预检不提交。真实生成使用 Runway 账户。" : "A dry run stops locally. Generation uses a Runway account."],
    [ltx, zh ? "禁止上传的照片" : "No upload permitted", zh ? "先选本地 Qwen 助手和本地视频模型，再附图。" : "Select local Qwen and a local video model before attaching the image.", zh ? "先核对设备兼容性与模型访问权。" : "Check device compatibility and model access."],
    [cli, zh ? "待处理的已有片段" : "Existing clip", zh ? "用命令行核对端点是否接受视频输入。" : "Check whether the endpoint accepts video input from the CLI.", zh ? "确认传输权限、文件限制和计价单位。" : "Verify upload rights, file limits and billing units."],
  ];
  return <div className={frame} data-category-size={entries.length}>
    <JumpLinks locale={locale} items={[
      ...(video ? [["compare", zh ? "比较制作方式" : "Compare workflows"]] : []),
      ...(skills ? [["category-skills", skills + (skills === 1 ? " Skill" : " Skills")]] : []),
      ...(projects ? [["category-projects", zh ? projects + " 个独立项目" : projects + (projects === 1 ? " project" : " projects")]] : []),
      ["choose",zh ? "跳至场景建议" : "Jump to scenarios"],
    ]} />
    {video && <section id="compare" className="scroll-mt-24 pt-6">
      <h2 className={heading}>{zh ? "先选素材，再看运行条件" : "Match your footage to a workflow"}</h2>
      <p className="mt-3 max-w-3xl leading-7">{zh ? "同一段需求可以交给 Agent 拆解，也可以直接操作软件。以下比较的是开工前的第一步，实际生成还需要准备相应工具。" : "A Skill guides an agent. A project gives you software to run. Compare the first step for each input before committing to a render."}</p>
      <div className="mt-6 overflow-hidden rounded-2xl border border-black/10">
        <table className="block w-full text-left text-sm leading-6 md:table md:table-fixed">
          <caption className="sr-only">{zh ? "按输入比较视频工作流" : "Video workflows by input"}</caption>
          <thead className="sr-only bg-black/[.04] md:not-sr-only md:table-header-group"><tr>
            {(zh ? ["输入","资源","第一步","运行前确认"] : ["Input","Resource","First step","Before running"]).map(label => <th key={label} scope="col" className="p-4">{label}</th>)}
          </tr></thead>
          <tbody className="block md:table-row-group">{rows.map(([id,input,action,limit]) => {
            const entry = entries.find(e => e.href === path(locale,id));
            if (!entry) throw new Error("Review video comparison target " + id);
            return <tr key={id} data-compare={id} className="block border-t border-black/10 p-4 first:border-0 md:table-row">
              <th scope="row" className="block align-top md:table-cell md:p-4">{input}</th>
              <td className="block py-2 align-top md:table-cell md:p-4"><Link className={link} href={entry.href}>{entry.name}</Link>
                <span className="ml-2 text-xs md:ml-0 md:block">{entry.entryType === "skill" ? "Skill" : zh ? "独立软件" : "Software"}</span></td>
              <td className="block align-top md:table-cell md:p-4">{action}</td>
              <td className="block pt-2 align-top md:table-cell md:p-4"><span className="font-medium md:hidden">{zh ? "运行前 · " : "Before running · "}</span>{limit}</td>
            </tr>;
          })}</tbody>
        </table>
      </div>
    </section>}
  </div>;
}

export function GuideCheck({locale, id}: {locale: SkillLocale; id: string}) {
  const zh = locale === "zh";
  if (![fal, runway, ltx].includes(id)) return null;
  const skill = id === fal;
  const terminal = id === runway;
  const fields = skill ? [
    [zh ? "宿主与工具" : "Host and tools", zh ? "终端 Agent 用 genmedia，插件宿主用已配置的 fal MCP 工具。单独加载指引无法发起生成。" : "Use genmedia with a terminal agent or configured fal MCP tools in a plugin host. Loading the instructions alone cannot start a render."],
    [zh ? "输入与授权" : "Input and consent", zh ? "准备有上传权的果酱瓶照片和一条运镜要求。先让 Agent 报出端点、计费单位和一次试片的预估费用。" : "Bring a jam jar photo cleared for upload and one camera move. Ask for the endpoint, billing unit and estimated cost of a single test."],
    [zh ? "交付示例" : "Example handoff", zh ? "慢推镜头附三张对照帧。三帧只能抽查，还要回放全片。发现字形变化时逐帧定位，标记返工。" : "Deliver a slow push-in with three sample frames. Play the full clip too. If a letter changes, locate the first defect frame by frame and flag it for revision."],
    [zh ? "端点不匹配" : "Wrong endpoint", zh ? "若只接受文字，先停下。换用支持首帧的端点后，重新核算费用并请求批准。" : "Stop if the endpoint only accepts text. Recheck cost and approval for an endpoint that accepts a first frame."],
  ] : terminal ? [
    [zh ? "终端环境" : "Terminal setup", zh ? "npm 安装路径需要 Node.js 20 或更高版本。提交前由账户持有人核对 Runway 配置与点数。" : "The npm route requires Node.js 20 or later. Have the account owner verify the Runway profile and credits before submission."],
    [zh ? "本地与云端" : "Local and hosted", zh ? "用 --dry-run 检查请求，确认画幅和五秒时长。只有获准提交后才把描述送往托管服务。" : "Use --dry-run to inspect the ratio and five-second duration locally. Send the prompt to the hosted service only after approval."],
    [zh ? "交付示例" : "Example handoff", zh ? "回放完整的五秒样片。交付 plane.mp4、任务 ID 和机头首次越过右窗框的时刻。超过 4 秒或未越过均未达标。" : "Play all five seconds. Deliver plane.mp4, the task ID and the first time the nose clears the right window frame. A crossing after 4 seconds or no crossing counts as a miss."],
    [zh ? "终端断开" : "Lost connection", zh ? "用已保存的任务 ID 查询状态。确认原任务失败并获得新的费用授权后再重试。" : "Look up the saved task ID. Retry only after confirming failure and obtaining approval for another charge."],
  ] : [
    [zh ? "工作站" : "Workstation", zh ? "LTX Desktop 目前为测试版。核对 Windows、Linux 或 Apple 芯片 Mac 对应的发行包和硬件表。先确认生成工具可用，再下载所需权重。" : "LTX Desktop is in beta. Check the release and hardware matrix for Windows, Linux or Apple silicon. Confirm generation is available before downloading weights."],
    [zh ? "素材与成本" : "Media and cost", zh ? "本地方案占用磁盘和算力。图片必须留在本机时，先选本地 Qwen 和本地视频模型，避免把附件交给云端助手。" : "Budget for disk and compute. For private images, select local Qwen and a local video model before attaching anything to the chat."],
    [zh ? "交付示例" : "Example handoff", zh ? "一条热气上升的片段，附杯柄首次偏离杯碟的时间点。杯柄一直稳定时注明通过。" : "Deliver a steam shot and the first timestamp where the handle shifts against the saucer. Mark a pass if the handle stays fixed."],
    [zh ? "看不到生成工具" : "Generation unavailable", zh ? "核对系统版本、显存或统一内存及模型权限。未经许可，别为绕过设备限制把照片改发到云端。" : "Check the OS, video or unified memory and model access. Ask permission before considering a cloud workflow for the photo."],
  ];
  return <section className={frame} data-guide={skill ? "skill" : terminal ? "cli" : "desktop"} aria-labelledby="check-title">
    <JumpLinks locale={locale} items={[["check-title",zh ? "开始前" : "Before you start"],["use-cases",zh ? "场景" : "Use cases"],["how-to",zh ? "操作步骤" : "Steps"]]} />
    <h2 id="check-title" className={heading+" scroll-mt-24 pt-5"}>{skill ? (zh ? "让 Agent 先核对瓶身标签" : "Brief your agent on the jar label") : terminal ? (zh ? "提交前核对终端和账户" : "Check the terminal and account before submitting") : (zh ? "让素材留在工作站" : "Keep the shot on your workstation")}</h2>
    <dl className="my-6 grid gap-x-10 md:grid-cols-2">{fields.map(([label,value]) => <div key={label} className="border-t border-black/10 py-5"><dt className="font-medium">{label}</dt><dd className="mt-2 max-w-prose leading-7">{value}</dd></div>)}</dl>
    <Link className={link} href={path(locale,"categories/video-production")+"#compare"}>{zh ? "比较其他素材与制作方式" : "Compare other inputs and workflows"}</Link>
  </section>;
}

export function PublisherGuide({locale, handle, entries, organizationProfile}: {
  locale: SkillLocale; handle: string; entries: Entries; organizationProfile: boolean;
}) {
  const zh = locale === "zh";
  const count = entries.length;
  const tier = count === 0 ? (organizationProfile ? "profile" : "reference") : count === 1 ? "single" : "multiple";
  const targets = [groupLink("skill"), groupLink("project")].filter(group => group.length);
  function groupLink(type: "skill" | "project") {
    const n = entries.filter(e => e.entryType === type).length;
    if (!n) return [];
    const label = type === "skill" ? n + (n === 1 ? " Skill" : " Skills") : zh ? n + " 个独立项目" : n + (n === 1 ? " project" : " projects");
    return ["publisher-" + type + "s-title", label];
  }
  const title = tier === "profile" ? (zh ? "组织资料" : "Organization profile")
    : tier === "reference" ? (zh ? "历史资料" : "Historical reference")
    : (zh ? "本站收录" : "Listed here");
  const decision = handle === "runwayml" ? [
    zh ? "接手团队的 Runway 账户" : "Taking over a team’s Runway setup",
    zh ? "先从 Runway 的 GitHub 组织确认 CLI 的发行来源，再请账户负责人确认允许使用的工作区。交接单只记配置名称、点数审批人和可用的生成范围，密钥由使用者在本机配置。" : "Verify the CLI release through Runway’s GitHub organization. Ask the account owner which workspace to use. Record the profile name, credit approver and permitted jobs in the handoff. Keep credentials on the operator’s machine.",
  ] : handle === "fal-ai-community" ? [
    zh ? "从制作要求走到一次调用" : "From a shot brief to a model call",
    zh ? "还没定镜头时，从视频 Skill 开始，让 Agent 列出首帧约束和验收标准。已有端点与输入文件时，进入 genmedia CLI 核对参数。两条路径都要单独确认上传权限和预算。" : "For an undecided shot, use the video Skill to define first-frame constraints and acceptance criteria. With an endpoint and a file in hand, use genmedia CLI to check parameters. Confirm upload rights and budget on either route.",
  ] : handle === "figma" ? [
    zh ? "把设计交给开发者前" : "Before a design handoff",
    zh ? "从官方 MCP 指南确认客户端的连接方式。先用获准的示例文件测试选中图层的读取权限。需要改动画布时，再核对连接类型、写入工具和编辑授权。把文件链接发给 Agent 不会改变共享设置。" : "Check the client connection in the official MCP guide. Test reading a selected layer in an approved sample file. Before changing the canvas, verify the connection type, available write tools and edit permission. Sharing a link with an agent does not change file permissions.",
  ] : null;
  return <div className={frame+" py-6"} data-publisher-tier={tier} data-listed={count}>
    <div className="rounded-2xl border border-black/10 bg-white/60 p-5 sm:p-7">
      <p className="text-sm font-medium">{title}</p>
      {!count ? <p className="mt-2 max-w-3xl leading-7">{zh ? "当前没有收录这位发布者的 Skill 或独立软件。下方资料可用于核对来源。" : "No Skills or software from this publisher are currently listed. Use the information below to check original sources."}{" "}
        <Link className={link} href={path(locale,"categories")}>{zh ? "按任务查找可用资源" : "Find listed resources by task"}</Link></p>
        : count === 1 ? <Link href={entries[0].href} className={link+" mt-2 inline-block"}>{entries[0].name} · {entries[0].entryType === "skill" ? "Skill" : zh ? "独立项目" : "Project"}</Link>
        : <JumpLinks locale={locale} items={targets} />}
      {decision && <div className="mt-4 max-w-3xl border-t border-black/10 pt-5">
        <h2 className={heading}>{decision[0]}</h2><p className="mt-3 leading-7">{decision[1]}</p>
        {handle === "figma" && <a className={link+" mt-3 inline-block"} href="https://developers.figma.com/docs/figma-mcp-server/">{zh ? "查看 Figma MCP 连接文档" : "Read the Figma MCP connection guide"}</a>}
      </div>}
    </div>
  </div>;
}
