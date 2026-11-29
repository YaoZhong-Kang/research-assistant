import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import {
  checkAiRateLimit,
  getClientIp,
} from "@/lib/rate-limit";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com",
  apiKey: process.env.DEEPSEEK_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    if (!process.env.DEEPSEEK_API_KEY) {
      return NextResponse.json(
        { error: "服务器尚未配置AI服务密钥" },
        { status: 500 }
      );
    }

    const body = await request.json();

    const title = body.title;
    const abstract = body.abstract;

    if (!title) {
      return NextResponse.json(
        { error: "缺少论文标题" },
        { status: 400 }
      );
    }

    if (!abstract) {
      return NextResponse.json(
        { error: "该文献没有可用摘要，暂时无法生成AI摘要导读" },
        { status: 400 }
      );
    }

    const ip =
        getClientIp(
            request
        );

        const rateLimit =
        checkAiRateLimit(
            ip
        );


        if (
        !rateLimit.allowed
        ) {

        const response =
            NextResponse.json(
            {
                error:
                `AI请求过于频繁，请约${rateLimit.retryAfterSeconds}秒后再试。`,
            },
            {
                status: 429,
            }
            );

        response.headers.set(
            "Retry-After",
            String(
            rateLimit.retryAfterSeconds
            )
        );

        return response;
        }

    const completion = await client.chat.completions.create({
      model: "deepseek-v4-flash",

      messages: [
        {
          role: "system",
          content: `
你是一名科研论文阅读辅助助手。

你的任务是帮助大学生快速理解论文，但必须严格基于用户提供的论文标题和摘要。

要求：
1. 不得编造摘要中没有出现的信息。
2. 如果某项信息无法从摘要判断，请明确写“摘要中未明确说明”。
3. 使用简洁、准确的中文。
4. 不要夸大论文结论。
5. 不要评价论文质量高低。
6. 自行生成的中文说明与英文缩写、专有名词或数字相邻时，不额外插入空格，例如“AI辅助”“OpenAlex文献”“共3项”；保留英文词组、论文原题、原始引文内部的正常空格及科学单位所需的空格。
          `.trim(),
        },

        {
          role: "user",
          content: `
论文标题：
${title}

论文摘要：
${abstract}

请按照下面格式进行解读：

### 研究问题
说明这篇论文主要想解决什么问题。

### 研究方法
说明作者采用了什么主要方法。如果摘要没有明确描述，请指出。

### 主要结论
总结摘要中明确给出的主要结果。

### 研究意义
说明这项研究可能解决了什么问题或有什么价值，仅根据摘要判断。

### 一句话总结
用一句话帮助第一次接触该领域的大学生理解这篇论文。
          `.trim(),
        },
      ],
    });

    const result =
      completion.choices[0]?.message?.content ||
      "模型没有返回有效内容。";

    return NextResponse.json({
      result,
    });
  } catch (error) {
    console.error("AI summary error:", error);

    return NextResponse.json(
      {
        error: "AI摘要导读失败，请稍后重试。",
      },
      {
        status: 500,
      }
    );
  }
}