import { APIError, handleAPIError } from "lib/errors";
import { checkIsAdmin } from "app/api/check-user-role";
import { socialLinksValidationSchema } from "./schema";
import { SocialLinksPayload } from "./types";
import { createSocialLink, getAllSocialLinks } from "./services";

export async function POST(req: Request) {
  try {
    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<SocialLinksPayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = socialLinksValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const keys = Object.keys(body);

    if (keys.length === 0) {
      throw new APIError("No links provided");
    }

    const promises = keys.map((key) => createSocialLink(key, body[key]!));
    await Promise.all(promises);

    return Response.json({ message: "Links created successfully!" });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET() {
  try {
    const links = await getAllSocialLinks();
    return Response.json(links);
  } catch (error) {
    return handleAPIError(error);
  }
}
