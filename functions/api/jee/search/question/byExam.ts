import { getTursoClient, TursoEnv } from "../../../../lib/turso";

type Question = {
  id: number;
  subject: string;
  type: number;
  question_text: string;
  options: string[];
  correct_answer: string;
  attempts_count: number;
  correct_attempts_count: number;
};

/**
 * Search questions from an exam using the exam's id.
 * # Parameters
 * - `examId` / `exam_id` : Must be included in the request.
 *
 *   example:
 *   ```js
 *    "/api/jee/search/question/byExam?examId=23"
 *    "/api/jee/search/question/byExam?exam_id=23"
 *   ```
 *
 * ---
 *
 * - `subject` : Optional. default is `"Physics"`.
 *
 *   example:
 *   ```js
 *    "/api/jee/search/question/byExam?examId=23&subject=chemistry"
 *   ```
 *
 * ---
 *
 * - `limit` : Optional. default is `25`.
 *
 *   example:
 *   ```js
 *    "/api/jee/search/question/byExam?examId=23&limit=15"
 *   ```
 */
export const onRequestGet: PagesFunction<TursoEnv> = async (context) => {
  const searchParams = new URL(context.request.url).searchParams;

  const examIdValue = searchParams.get("examId") ?? searchParams.get("exam_id");

  const rawSubject = searchParams.get("subject")?.trim();

  const subject =
    rawSubject && rawSubject.toLowerCase() !== "all" ? rawSubject : null;

  const limitValue = searchParams.get("limit");

  try {
    const examId = Number(examIdValue);

    if (
      !examIdValue ||
      !Number.isFinite(examId) ||
      !Number.isSafeInteger(examId)
    ) {
      return Response.json(
        {
          success: false,
          result: { questions: [] },
          error: "Invalid exam id",
        },
        { status: 400 }
      );
    }

    const parsedLimit = limitValue ? Number(limitValue) : 25;
    const limit =
      Number.isFinite(parsedLimit) &&
      Number.isSafeInteger(parsedLimit) &&
      parsedLimit > 0
        ? Math.min(parsedLimit, 25)
        : 25;

    const turso = getTursoClient(context.env);

    const conditions = ["qe.exam_id = ?"];
    const args: (string | number)[] = [examId];

    if (subject) {
      conditions.push("LOWER(t.subject) = LOWER(?)");
      args.push(subject);
    }

    args.push(limit);

    const result = await turso.execute({
      sql: `
        SELECT
          q.id,
          COALESCE(MIN(t.subject), '') AS subject,
          q.type,
          q.question_text,
          q.options,
          q.correct_answer,
          q.attempts_count,
          q.correct_attempts_count
        FROM questions AS q
        INNER JOIN question_r_exams AS qe ON qe.question_id = q.id
        LEFT JOIN question_r_topics AS qt ON qt.question_id = q.id
        LEFT JOIN topics AS t ON t.id = qt.topic_id
        WHERE ${conditions.join(" AND ")}
        GROUP BY q.id
        ORDER BY q.id DESC
        LIMIT ?
      `,
      args,
    });

    return Response.json({
      success: true,
      result: {
        questions: result.rows as unknown as Question[],
      },
    });
  } catch (error: unknown) {
    console.error(error);

    return Response.json(
      {
        success: false,
        error: "Internal server error",
      },
      { status: 500 }
    );
  }
};
