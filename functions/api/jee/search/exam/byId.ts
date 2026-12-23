import { getTursoClient, TursoEnv } from "../../../../lib/turso";

export const onRequestGet: PagesFunction<TursoEnv> = async (context) => {
  const searchParams = new URL(context.request.url).searchParams;
  const examIdValue = searchParams.get("examId") ?? searchParams.get("exam_id");

  try {
    const examId = Number(examIdValue);

    if (!Number.isFinite(examId) || !Number.isSafeInteger(examId)) {
      return Response.json({
        success: false,
        result: {
          exam: null,
        },
        error: "Invalid exam id",
      });
    }

    const turso = getTursoClient(context.env);
    const result = await turso.execute({
      sql: `SELECT * FROM exams where id = ?`,
      args: [examId],
    });

    return Response.json({
      success: true,
      result: {
        exam: result.rows[0],
      },
    });
  } catch (error: unknown) {
    console.error(error);

    return Response.json(
      {
        success: false,
        result: null,
        error: "An unexpected error occurred",
      },
      { status: 500 }
    );
  }
};
