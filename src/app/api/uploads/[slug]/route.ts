import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import { s3 } from "lib/s3";
import { APIError, handleAPIError } from "lib/errors";
import { checkIsAdmin } from "app/api/check-user-role";
import { SlugParams } from "app/api/types";
import { appConfig } from "utils/config";

export async function DELETE(_: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;
    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const command = new DeleteObjectCommand({
      Key: slug,
      Bucket: appConfig.aws.bucketName
    });

    await s3.send(command);
    return Response.json({ success: true, message: "Deleted successfully!" });
  } catch (error) {
    return handleAPIError(error);
  }
}
