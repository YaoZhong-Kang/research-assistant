
import Link from "next/link";

const steps = [
  {
    title: "明确研究兴趣",
    description:
      "从课程学习、实验现象或生活观察出发，选择自己感兴趣的研究方向。",
    example:
      "例如：对大学生如何使用 AI 辅助阅读科研文献感兴趣。",
    tasks: [
      "写下一个感兴趣的研究方向",
      "列出 2—3 个相关关键词",
    ],
  },
  {
    title: "提出具体问题",
    description:
      "将宽泛的兴趣转化为范围明确、可以通过资料或数据讨论的问题。",
    example:
      "例如：使用 AI 阅读论文时，学生是否会主动核验原始文献来源？",
    tasks: [
      "明确研究对象和问题范围",
      "思考需要哪些证据才能回答问题",
    ],
  },
  {
    title: "检索相关文献",
    description:
      "通过关键词、论文标题或 DOI 检索已有研究，了解别人已经做了什么。",
    example:
      "例如：检索 AI、academic reading、source verification 等关键词。",
    tasks: [
      "找到 3—5 篇相关文献",
      "核对论文标题、作者、年份及 DOI",
    ],
  },
  {
    title: "记录阅读证据",
    description:
      "阅读时区分作者的研究结果、自己的理解和仍然存在的问题。",
    example:
      "例如：建立文献阅读表，记录研究问题、方法、结论和原始来源。",
    tasks: [
      "整理每篇文献的基本信息",
      "记录方法、主要发现和不理解之处",
    ],
  },
  {
    title: "与导师讨论",
    description:
      "将初步阅读结果和具体疑问带给导师，讨论研究方向是否可行。",
    example:
      "例如：准备一页研究问题说明和相关文献清单。",
    tasks: [
      "整理最想请教的 2—3 个问题",
      "根据导师反馈调整研究计划",
    ],
  },
];

export default function GuidePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-5xl px-6 py-16">

        <p className="text-sm font-medium text-blue-700">
          Research Starter Guide
        </p>

        <h1 className="mt-3 text-4xl font-bold text-gray-900">
          第一次做科研
        </h1>

        <p className="mt-5 max-w-3xl leading-8 text-gray-600">
          科研不一定从复杂的实验或论文写作开始。
          对于初次接触科研的同学，可以先从明确兴趣、
          提出问题和阅读文献开始，逐步形成自己的研究思路。
        </p>

        <div className="mt-10 space-y-5">
          {steps.map((step, index) => (
            <section
              key={step.title}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-900 font-bold text-white">
                  {index + 1}
                </span>

                <h2 className="text-xl font-semibold text-gray-900">
                  {step.title}
                </h2>
              </div>

              <p className="mt-5 leading-7 text-gray-700">
                {step.description}
              </p>

              <div className="mt-4 rounded-xl bg-blue-50 p-4">
                <p className="text-sm font-semibold text-blue-900">
                  参考示例
                </p>

                <p className="mt-2 text-sm leading-7 text-blue-900">
                  {step.example}
                </p>
              </div>

              <div className="mt-5">
                <h3 className="text-sm font-semibold text-gray-900">
                  这一步可以做什么？
                </h3>

                <ul className="mt-3 space-y-2 text-sm text-gray-600">
                  {step.tasks.map((task) => (
                    <li key={task}>
                      □ {task}
                    </li>
                  ))}
                </ul>
              </div>

              {index === 2 && (
                <Link
                  href="/literature"
                  className="mt-5 inline-flex rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-700"
                >
                  打开文献助手 →
                </Link>
              )}
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="font-semibold text-gray-900">
            科研入门提醒
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-600">
            本指南仅提供一般性入门路径。
            实际科研过程可能需要反复修改研究问题，
            AI 生成的信息应结合原始文献核验，
            具体研究方案应与导师讨论确定。
          </p>
        </div>

        <div className="mt-8">
          <Link
            href="/"
            className="text-sm font-medium text-gray-600 hover:text-black"
          >
            ← 返回首页
          </Link>
        </div>

      </div>
    </main>
  );
}
