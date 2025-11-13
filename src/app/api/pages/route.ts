import { createSlug } from "lib/helpers";
import { sanitizeOutput } from "lib/validators";
import { APIError, handleAPIError } from "lib/errors";
import { CreatePayload } from "./types";
import { validationSchema } from "./schema";
import { checkPageExists, createPage, findAllPages } from "./services";
import { checkIsAdmin } from "../check-user-role";

export async function POST(req: Request) {
  try {
    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<CreatePayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = validationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message, 400);
    }

    const { title, content, route, isPublished, metaKeywords, seoDescription, seoTitle } =
      validation.data;

    const slug = createSlug(route);
    const pageExists = await checkPageExists(slug);

    if (pageExists) {
      throw new APIError("Page already exists with given title", 400);
    }

    const createdPage = await createPage({
      title,
      slug,
      route,
      seoTitle,
      isPublished,
      metaKeywords,
      seoDescription,
      content: sanitizeOutput(content ?? "")
    });

    return Response.json(createdPage, { status: 201 });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET() {
  try {
    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const pages = await findAllPages();
    return Response.json(pages);
  } catch (error) {
    return handleAPIError(error);
  }
}
