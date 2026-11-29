import Link from "next/link";

const steps = [
  {
    title: "确定一个研究方向",
    description:
      "研究方向可以来自个人兴趣、课程学习、实验现象，也可以来自导师提供的课题。先明确自己准备探索的范围。",
    example:
      "例如：关注大学生使用 AI 阅读学术论文时，如何判断信息是否可靠。",
    tasks: [
      "用一句话写下目前的研究方向",
      "列出 2—3 个用于检索的关键词",
    ],
  },
  {
    title: "把方向变成具体问题",
    description:
      "把宽泛的方向缩小为能够查阅资料、收集证据或进行分析的问题。起初的问题不必完美，后续还可以修改。",
    example:
      "例如：使用 AI 辅助阅读时，学生核对原始文献来源的情况如何？",
    tasks: [
      "明确研究对象和问题范围",
      "想一想哪些证据可以回答这个问题",
    ],
  },
  {
    title: "检索并核对相关文献",
    description:
      "了解已有研究解决了什么问题、用了什么方法。注意区分真实的文献记录和 AI 生成的解释。",
    example:
      "例如：检索 academic reading、AI literacy、source verification 等关键词。",
    tasks: [
      "找到几篇与问题直接相关的文献",
      "核对标题、作者、年份和 DOI 等来源信息",
    ],
  },
  {
    title: "整理证据与自己的疑问",
    description:
      "阅读文献时记录研究方法、主要发现和适用条件，也记录自己仍然不理解的地方。把原文观点与个人推测分开。",
    example:
      "例如：制作文献阅读表，分别记录作者结论、证据来源和自己的疑问。",
    tasks: [
      "整理文献阅读记录并保存来源",
      "找出已有研究中尚未回答清楚的问题",
    ],
  },
  {
    title: "与导师讨论初步方案",
    description:
      "根据已有文献，和导师讨论研究问题是否可行、适合什么方法，以及时间、资源和伦理方面需要注意的事项。",
    example:
      "例如：讨论是否通过匿名问卷和阅读任务来观察学生的文献核验行为。",
    tasks: [
      "准备一页研究问题和初步方案",
      "确认方法、所需资源及数据使用边界",
    ],
  },
  {
    title: "小范围试做并调整",
    description:
      "先用一个小任务或少量测试数据验证方案是否可行。把失败、偏差和不确定之处记录下来，再决定如何继续。",
    example:
      "例如：先安排几名同学试做阅读任务，检查题目是否清楚、记录方法是否可用。",
    tasks: [
      "完成一次小规模测试并记录过程",
      "根据结果调整问题、方法或后续计划",
    ],
  },
];

export default function GuidePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-5xl px-6 py-14 sm:py-16">
        <p className="text-sm font-medium text-blue-700">
          科研入门指南 · 六步起步
        </p>

        <h1 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
          第一次做科研
        </h1>

        <p className="mt-5 max-w-3xl leading-8 text-gray-600">
          从一个感兴趣的问题出发，查阅已有研究，与导师讨论可行方案，
          再通过小规模尝试逐步完善。以下六步是一条参考路径，
          不是所有学科都必须遵守的固定顺序。
        </p>

        <div className="mt-9 space-y-5">
          {steps.map((step, index) => (
            <section
              key={step.title}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-900 font-bold text-white">
                  {index + 1}
                </span>

                <h2 className="text-lg font-semibold text-gray-900 sm:text-xl">
                  {step.title}
                </h2>
              </div>

              <p className="mt-4 leading-7 text-gray-700">
                {step.description}
              </p>

              <div className="mt-4 rounded-xl bg-blue-50 px-4 py-3">
                <p className="text-sm font-semibold text-blue-900">
                  举个例子
                </p>
                <p className="mt-1 text-sm leading-7 text-blue-900">
                  {step.example}
                </p>
              </div>

              <div className="mt-5">
                <h3 className="text-sm font-semibold text-gray-900">
                  可以尝试完成
                </h3>

                <ul className="mt-3 space-y-2">
                  {step.tasks.map((task) => (
                    <li key={task}>
                      <label className="flex cursor-pointer items-start gap-3 rounded-lg px-2 py-2 text-sm leading-6 text-gray-700 transition hover:bg-gray-50">
                        <input
                          type="checkbox"
                          className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-blue-900"
                        />
                        <span>{task}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>

              {index === 2 && (
                <Link
                  href="/literature"
                  className="mt-4 inline-flex rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-700"
                >
                  使用文献助手 →
                </Link>
              )}
            </section>
          ))}
        </div>

        <div className="mt-9 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
          <h2 className="font-semibold text-gray-900">
            科研往往需要反复调整
          </h2>
          <p className="mt-3 text-sm leading-7 text-gray-600">
            读完文献可能需要重新提出问题，试做后也可能需要修改方法。
            建议保存原始资料和过程记录，遇到不确定的地方及时与导师交流。
            本页勾选仅帮助整理当前清单，刷新后会重置。
          </p>
        </div>

        <div className="mt-8">
          <Link
            href="/"
            className="text-sm font-medium text-gray-600 transition hover:text-black"
          >
            ← 返回首页
          </Link>
        </div>
      </div>
    </main>
  );
}
