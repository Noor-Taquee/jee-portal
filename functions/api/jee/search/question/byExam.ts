import { getTursoClient, TursoEnv } from "../../../../lib/turso";

export const onRequestGet: PagesFunction<TursoEnv> = async (context) => {
  const searchParams = new URL(context.request.url).searchParams;
  const examIdValue = searchParams.get("examId") ?? searchParams.get("exam_id");
  const limitValue = searchParams.get("limit");

  try {
    const examId = Number(examIdValue);

    if (!examIdValue || !Number.isFinite(examId) || !Number.isSafeInteger(examId)) {
      return Response.json(
        {
          success: false,
          result: { questions: [] },
          error: "Invalid exam id",
        },
        { status: 400 }
      );
    }

    const parsedLimit = limitValue ? Number(limitValue) : 75;
    const limit =
      Number.isFinite(parsedLimit) && Number.isSafeInteger(parsedLimit) && parsedLimit > 0
        ? Math.min(parsedLimit, 75)
        : 75;

    const turso = getTursoClient(context.env);

    const result = await turso.execute({
      sql: `
      WITH matched_questions AS (
        SELECT
          questions.id,
          questions.type,
          questions.question_text,
          questions.options,
          questions.correct_answer,
          questions.attempts_count,
          questions.correct_attempts_count
        FROM questions
        INNER JOIN question_r_exams
          ON question_r_exams.question_id = questions.id
        WHERE question_r_exams.exam_id = ?
        ORDER BY questions.id DESC
        LIMIT ?
      )
      SELECT
        id,
        type,
        question_text,
        options,
        correct_answer,
        attempts_count,
        correct_attempts_count
      FROM matched_questions
      ORDER BY id DESC
      `,
      args: [examId, limit],
    });

    return Response.json({
      success: true,
      result: {
        questions: result.rows,
      },
    });
  } catch (error: unknown) {
    console.error(error);

        const err = error as {
          name?: string;
          message?: string;
          code?: string;
          cause?: unknown;
        };

        return Response.json(
          {
            success: false,
            error: "Internal server error",
            extra: {
              name: err?.name,
              code: err?.code,
              message: err?.message,
              cause:
                err?.cause instanceof Error
                  ? { name: err.cause.name, message: err.cause.message }
                  : err?.cause,
            },
          },
          { status: 500 }
        );
  }
};
