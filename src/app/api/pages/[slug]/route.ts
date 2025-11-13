import { sanitizeOutput } from "lib/validators";
import { APIError, handleAPIError } from "lib/errors";
import { SlugParams } from "app/api/types";
import { checkIsAdmin } from "app/api/check-user-role";
import { checkPageExists, deletePage, findOnePage, updatePage } from "../services";
import { updateValidationSchema } from "../schema";
import { UpdatePayload } from "../types";

export async function PATCH(req: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;

    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const pageExists = await checkPageExists(slug);
    if (!pageExists) {
      throw new APIError("Page not found", 404);
    }

    const body: UpdatePayload = await req.json();

    const validation = updateValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { title, content, isPublished, metaKeywords, seoDescription, seoTitle } =
      validation.data;

    const updatedPage = await updatePage(slug, {
      title,
      seoTitle,
      isPublished,
      metaKeywords,
      seoDescription,
      content: content ? sanitizeOutput(content) : undefined
    });

    return Response.json(updatedPage);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(_: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;

    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const page = await findOnePage(slug);
    if (!page) {
      throw new APIError("Page not found", 404);
    }

    return Response.json(page);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;

    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const pageExists = await checkPageExists(slug);
    if (!pageExists) {
      throw new APIError("Page not found", 404);
    }

    await deletePage(slug);

    return Response.json({ message: "Page deleted Successfully!" });
  } catch (error) {
    return handleAPIError(error);
  }
}
