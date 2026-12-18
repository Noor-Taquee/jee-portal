import { getTursoClient, TursoEnv } from "../../../../lib/turso";

const MAX_RESULTS = 15;

const EXAM_TYPE_MAP = new Map<string, string>([
  ["iit-jee", "IIT-JEE"],
  ["aieee", "AIEEE"],
  ["jee advanced", "JEE Advanced"],
  ["jee main", "JEE Main"],
]);

export const onRequestGet: PagesFunction<TursoEnv> = async (context) => {
  const searchParams = new URL(context.request.url).searchParams;

  const rawExamType =
    searchParams.get("examType") ?? searchParams.get("exam_type");
  const examType = EXAM_TYPE_MAP.get(rawExamType?.trim().toLowerCase() ?? "");
  if (!examType) {
    return Response.json(
      {
        success: false,
        result: {
          examType: "Unknown",
          exams: [],
        },
        error: "Invalid exam type",
      },
      { status: 400 }
    );
  }

  const rawOffset = searchParams.get("offset") ?? 0;
  const offset = Number(rawOffset);
  if (offset === null || !Number.isSafeInteger(offset) || offset < 0) {
    return Response.json(
      {
        success: false,
        result: {
          examType,
          exams: [],
        },
        error: "Invalid offset",
      },
      { status: 400 }
    );
  }

  try {
    const turso = getTursoClient(context.env);
    const result = await turso.execute({
      sql: `
				SELECT id, name, exam_type, date
				FROM exams
				WHERE exam_type = ?
				ORDER BY date DESC
				LIMIT ? OFFSET ?;
			`,
      args: [examType, MAX_RESULTS, offset],
    });

    return Response.json(
      {
        success: true,
        result: {
          examType: examType,
          exams: result.rows,
        },
      },
      {
        headers: {
          "Cache-Control": "public, max-age=300, s-maxage=3600",
        },
      }
    );
  } catch (error: unknown) {
    console.error(error);

    return Response.json(
      {
        success: false,
        result: {
          examType: examType || "Unknown",
          exams: [],
        },
        error: "Unable to search exams",
      },
      { status: 500 }
    );
  }
};
