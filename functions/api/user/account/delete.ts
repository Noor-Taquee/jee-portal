import { verifyRequest } from "../../../lib/auth";
import { verifyPassword } from "../../../lib/crypto";
import { D1Env } from "../../../lib/d1";

export const onRequestDelete: PagesFunction<D1Env> = async (context) => {
  try {
    // Validate token
    const res = await verifyRequest(context.request, context.env.DB, 0);

    // Invalid session
    if (!res || !res.user) {
      return Response.json(
        { success: false, error: res?.error || "Invalid session" },
        { status: 401 }
      );
    }

    // Parse request body safely
    let body: { password?: unknown };
    try {
      body = await context.request.json<{ password?: unknown }>();
    } catch {
      return Response.json(
        { success: false, error: "Invalid request body" },
        { status: 400 }
      );
    }

    const rawPass = body?.password;
    if (typeof rawPass !== "string" || !rawPass) {
      return Response.json(
        { success: false, error: "Password is required" },
        { status: 400 }
      );
    }

    // Fetch stored password hash
    const userRow = await context.env.DB.prepare(
      `SELECT password FROM users WHERE id = ?`
    )
      .bind(res.user.id)
      .first<{ password: string | null }>();

    if (!userRow?.password) {
      return Response.json(
        { success: false, error: "Incorrect password" },
        { status: 401 }
      );
    }

    const isValidPassword = await verifyPassword(rawPass, userRow.password);
    if (!isValidPassword) {
      return Response.json(
        { success: false, error: "Incorrect password" },
        { status: 401 }
      );
    }

    // Delete the user
    const delUserQuery = await context.env.DB.prepare(
      `DELETE FROM users WHERE id = ?;`
    )
      .bind(res.user.id)
      .run();

    if (!delUserQuery.success) {
      return Response.json(
        { success: false, error: "Couldn't delete the account" },
        { status: 500 }
      );
    }

    if ((delUserQuery.meta?.changes ?? 0) === 0) {
      return Response.json(
        { success: false, error: "Account not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
    });
  } catch (err) {
    console.error("Error deleting account:", err);

    return Response.json(
      {
        success: false,
        error: "Unable to delete the account",
      },
      { status: 500 }
    );
  }
};
