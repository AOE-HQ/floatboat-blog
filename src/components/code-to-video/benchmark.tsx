import { useState } from "react";
import s from "./motion.module.css";

const arena = "https://higgsfield.ai/arena?board=llm";
const intelligence = "https://intelligence.ai/leaderboard/code/code-to-video";
const models = [
  [
    "GPT-Ada",
    "Detailed materials and reflections",
    "3D product reveals",
    "First in all three Arena categories",
    "Access can depend on rollout",
    "材质和反光细节丰富",
    "三维产品发布片",
    "三个分榜均居首位",
    "使用资格受开放范围限制",
  ],
  [
    "Claude Opus 5.6",
    "Continuous camera moves and fine mechanics",
    "Scientific close-ups and cutaways",
    "Second across all three categories",
    "Fewer votes than the other top three models",
    "长镜头衔接、精细机械结构",
    "科普微距、机械剖面",
    "三个分榜均居第二",
    "总榜票数在前三名中最少",
  ],
  [
    "GPT-6.3 Astra",
    "Stylized sets and character movement",
    "Animated shorts",
    "Third in films and reconstruction",
    "Fourth in motion graphics",
    "风格化布景和角色动作",
    "叙事动画短片",
    "短片与复刻均列第三",
    "动效排第四",
  ],
  [
    "Claude Sonnet 5.6",
    "Timing and graphic transitions",
    "UI demos and kinetic type",
    "Third in motion graphics",
    "Fourth in films and reconstruction",
    "图形转场与节奏",
    "界面演示、动态排版",
    "动效排名第三",
    "短片与复刻均列第四",
  ],
  [
    "Claude Fable 5.2",
    "Layered, illustrated scenes",
    "Animated explainers",
    "Second in the Intelligence snapshot",
    "Seventh in Arena motion graphics",
    "多层插画风场景",
    "动画讲解",
    "Intelligence 快照排名第二",
    "Arena 动效排名第七",
  ],
  [
    "MiniMax M4",
    "Scripted 3D and WebGL animation",
    "Data stories and brand motion",
    "167 wins in 213 Intelligence battles",
    "No comparable Arena top-ten scores",
    "代码控制的三维和 WebGL 动画",
    "数据故事、品牌动效",
    "Intelligence 213 场对战取得 167 胜",
    "未进入 Arena 快照前十，缺少同口径分项",
  ],
] as const;
// Snapshot, 2026-12-23. Keep each provider's population and score scale separate.
const scores = [
  [models[0][0], "1300 ±40", "86.1%", "2,732", 1277, 1286, 1449],
  [models[1][0], "1183 ±45", "73.7%", "1,630", 1194, 1172, 1262],
  [models[2][0], "1128 ±33", "75.2%", "4,574", 1084, 1122, 1214],
  [models[3][0], "1086 ±37", "62.7%", "1,780", 1163, 1075, 1105],
  [models[4][0], "966 ±22", "46.8%", "4,020", 935, 1031, 994],
  [models[5][0], "—", "—", "—", "—", "—", "—"],
];
const battles = [
  ["GPT-6.3 Astra (max)", 1524, "89.0%", "±3.1%", 347, 43, 390],
  [models[4][0], 1423, "82.3%", "±3.2%", 452, 97, 549],
  [models[5][0], 1364, "78.4%", "±5.5%", 167, 46, 213],
];
export function Benchmark({ zh }: { zh: boolean }) {
  const [mode, setMode] = useState(0);
  const tabs = zh
    ? ["Higgsfield 分项", "Intelligence 对战", "质感与选型"]
    : ["Higgsfield Arena", "Intelligence", "Visual style & use cases"];
  const heads = zh
    ? [
        ["模型", "总分", "胜率", "投票", "动效", "短片", "Blender 复刻"],
        ["模型", "Elo", "胜率", "误差", "胜", "负", "对战"],
        ["模型", "画面质感", "适用场景", "优势", "局限"],
      ]
    : [
        [
          "Model",
          "Score",
          "Win rate",
          "Votes",
          "Motion",
          "Films",
          "Blender recreation",
        ],
        ["Model", "Elo", "Win rate", "Margin", "Wins", "Losses", "Battles"],
        ["Model", "Visual style", "Best fit", "Strength", "Limitation"],
      ];
  const groups = [
    scores,
    battles,
    models.map((m) => [m[0], ...m.slice(zh ? 5 : 1, zh ? 9 : 5)]),
  ];
  const notes = zh
    ? [
        "同提示词盲评。横向查看各项，分数在同列内比较。破折号表示未列入该榜前十。",
        "有声代码动画短片盲评。Elo 仅在本榜内可比。",
        "根据公开案例与分榜整理的选型建议，画面也受素材、渲染器和预算影响。",
      ]
    : [
        "Blind votes on matching prompts. Compare scores within each column. A dash means outside the published top ten.",
        "Blind comparisons of coded shorts with sound. Compare Elo only within this board.",
        "Editorial guidance from public demos and rankings. Assets, renderer and budget also shape the result.",
      ];
  return (
    <section className={s.lab} id="models">
      <h2>
        {zh ? "代码生成视频模型基准对比" : "Code-to-video model benchmarks"}
      </h2>
      <div
        className={s.switcher}
        role="group"
        aria-label={zh ? "对比维度" : "Comparison view"}
      >
        {tabs.map((name, i) => (
          <button
            key={name}
            aria-pressed={mode === i}
            onClick={() => setMode(i)}
          >
            {name}
          </button>
        ))}
      </div>
      {groups.map((rows, i) => (
        <div hidden={mode !== i} key={tabs[i]} className={s.panel}>
          <div
            className={s.matrix}
            role="region"
            tabIndex={0}
            aria-label={tabs[i]}
          >
            <table
              className={i === 2 ? s.profiles : undefined}
              aria-label={tabs[i]}
            >
              <thead>
                <tr>
                  {heads[i].map((h, k) => (
                    <th scope="col" key={h}>
                      {!i && k >= 4 ? (
                        <a
                          href={
                            arena +
                            "&case=" +
                            ["code+motion", "code+films", "blender+recreation"][
                              k - 4
                            ]
                          }
                        >
                          {h} ↗
                        </a>
                      ) : (
                        h
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, j) => (
                  <tr key={row[0]}>
                    {row.map((cell, k) =>
                      k === 0 ? (
                        <th scope="row" key={k}>
                          {cell}
                        </th>
                      ) : (
                        <td key={k} data-label={heads[i][k]}>
                          {i === 0 && j === 5 && k === 1 ? (
                            <button onClick={() => setMode(1)}>
                              {zh ? "查看 Elo" : "See Elo"} →
                            </button>
                          ) : (
                            cell
                          )}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={s.cite}>
            <span>{notes[i]}</span>
            <span>
              2026-12-23 ·{" "}
              {i === 2 ? (
                <>
                  <a href="https://openai.com/index/next-generation-game-development/">
                    OpenAI
                  </a>{" "}
                  ·{" "}
                  <a href="https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6">
                    Anthropic
                  </a>{" "}
                  · <a href="https://www.minimax.io/blog/m4">MiniMax</a>
                </>
              ) : (
                <a href={i === 0 ? arena : intelligence}>{tabs[i]} ↗</a>
              )}
            </span>
          </div>
        </div>
      ))}
    </section>
  );
}
