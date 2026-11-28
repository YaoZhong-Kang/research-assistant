import { NextRequest, NextResponse } from "next/server";

type CrossrefDate = {
  "date-parts"?: number[][];
};

type CrossrefWork = {
  DOI?: string;
  title?: string[];
  author?: {
    given?: string;
    family?: string;
  }[];
  published?: CrossrefDate;
  "published-online"?: CrossrefDate;
  "published-print"?: CrossrefDate;
  issued?: CrossrefDate;
};

function normalizeDoi(value: string) {
  return value
    .trim()
    .replace(/^https?:\/\/(dx\.)?doi\.org\//i, "")
    .replace(/^doi:\s*/i, "")
    .toLowerCase();
}

function normalizeText(value: string) {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "");
}

// 作者名字的顺序可能不同，例如 "John Smith" 与 "Smith, John"。
function normalizeAuthor(value: string) {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .split(/\s+/)
    .sort()
    .join(" ");
}

function publicationYears(work: CrossrefWork) {
  const dates = [
    work.published,
    work["published-online"],
    work["published-print"],
    work.issued,
  ];

  return Array.from(
    new Set(
      dates
        .flatMap((date) => date?.["date-parts"] ?? [])
        .map((parts) => parts[0])
        .filter((year): year is number =>
          typeof year === "number" && Number.isFinite(year)
        )
    )
  );
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const doi = normalizeDoi(params.get("doi") ?? "");
  const expectedTitle = (params.get("title") ?? "").trim();
  const expectedAuthor = (params.get("author") ?? "").trim();
  const expectedYear = Number(params.get("year") ?? 0);

  if (
    doi.length > 250 ||
    expectedTitle.length > 500 ||
    expectedAuthor.length > 200 ||
    !/^10\.\d{4,9}\/\S+$/i.test(doi)
  ) {
    return NextResponse.json(
      { error: "缺少有效 DOI，暂时无法自动核验题录。" },
      { status: 400 }
    );
  }

  const url = `https://api.crossref.org/works/${encodeURIComponent(doi)}`;

  try {
    const contact = process.env.CROSSREF_CONTACT_EMAIL?.trim();
    const targetUrl = contact
      ? `${url}?mailto=${encodeURIComponent(contact)}`
      : url;

    const response = await fetch(targetUrl, {
      headers: {
        Accept: "application/json",
        "User-Agent":
          "ResearchAssistant/1.0 (https://github.com/YaoZhong-Kang/research-assistant)",
      },
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(8000),
    });

    // 404 不代表虚假，也可能是 DataCite 等其他机构登记的 DOI。
    if (response.status === 404) {
      return NextResponse.json({
        status: "not_found",
        message: "Crossref 未找到该 DOI 的登记记录，不代表文献不存在，请人工核验。",
        differences: [],
      });
    }

    if (!response.ok) {
      return NextResponse.json(
        {
          error: response.status === 429
            ? "Crossref 请求较频繁，请稍后再试。"
            : `Crossref 暂不可用（HTTP ${response.status}），请稍后重试。`,
        },
        { status: 503 }
      );
    }

    const data = (await response.json()) as { message?: CrossrefWork };
    const work = data.message;

    if (!work) {
      return NextResponse.json(
        { error: "Crossref 没有返回有效的题录信息。" },
        { status: 502 }
      );
    }

    const registeredTitle = work.title?.[0]?.trim() ?? "";
    const firstAuthor = [
      work.author?.[0]?.given,
      work.author?.[0]?.family,
    ].filter(Boolean).join(" ").trim();
    const years = publicationYears(work);
    const differences: string[] = [];

    if (normalizeDoi(work.DOI ?? "") !== doi) {
      differences.push("DOI 与 OpenAlex 记录不一致");
    }

    if (
      expectedTitle &&
      registeredTitle &&
      normalizeText(expectedTitle) !== normalizeText(registeredTitle)
    ) {
      differences.push("论文题名存在差异");
    }

    if (
      Number.isInteger(expectedYear) &&
      expectedYear > 0 &&
      years.length > 0 &&
      !years.includes(expectedYear)
    ) {
      differences.push("发表年份存在差异");
    }

    if (
      expectedAuthor &&
      firstAuthor &&
      normalizeAuthor(expectedAuthor) !== normalizeAuthor(firstAuthor)
    ) {
      differences.push("第一作者姓名存在差异");
    }

    const hasMissingFields =
      (Boolean(expectedTitle) && !registeredTitle) ||
      (Boolean(expectedAuthor) && !firstAuthor) ||
      (expectedYear > 0 && years.length === 0);

    const status = differences.length > 0
      ? "different"
      : hasMissingFields
        ? "needs_review"
        : "matched";

    return NextResponse.json({
      status,
      message: status === "matched"
        ? "Crossref 与 OpenAlex 的核心题录字段匹配；不代表研究结论已获验证。"
        : status === "different"
          ? "两处题录存在差异，请打开原始来源人工核对。"
          : "已获取 Crossref 记录，但部分字段缺失，请人工核对。",
      differences,
      sourceUrl: url,
      registered: {
        doi: work.DOI ?? "",
        title: registeredTitle,
        firstAuthor,
        years,
      },
    });
  } catch (error) {
    console.error("Crossref verification error:", error);

    const timedOut =
      error instanceof Error &&
      (error.name === "TimeoutError" || error.name === "AbortError");

    return NextResponse.json(
      {
        error: timedOut
          ? "Crossref 核验超时，请稍后重试。"
          : "Crossref 核验服务异常，请稍后重试。",
      },
      { status: 503 }
    );
  }
}
