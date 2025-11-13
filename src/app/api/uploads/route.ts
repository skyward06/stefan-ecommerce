import path from "path";
import { ListObjectsV2Command, PutObjectCommand } from "@aws-sdk/client-s3";

import { getS3Url, s3 } from "lib/s3";
import { APIError, handleAPIError } from "lib/errors";
import { checkIsAdmin, checkUserLoggedIn } from "app/api/check-user-role";
import { appConfig } from "utils/config";

export async function POST(req: Request) {
  try {
    const user = await checkUserLoggedIn();
    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      throw new APIError("File is required!");
    }

    // CONVERT TO BUFFER FOR UPLOAD TO AWS
    const fileBuffer = Buffer.from(await file.arrayBuffer());

    // UPDATE FILE NAME
    const extName = path.extname(file.name);
    const fileName = file.name.replace(extName, "").toLowerCase().split(" ").join("-");
    const updatedFileName = `${fileName}-${Date.now()}${extName}`;

    const command = new PutObjectCommand({
      Body: fileBuffer,
      Key: updatedFileName,
      ContentType: file.type,
      Bucket: appConfig.aws.bucketName
    });

    await s3.send(command);

    return Response.json(
      {
        success: true,
        url: getS3Url(updatedFileName)
      },
      { status: 201 }
    );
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

    const command = new ListObjectsV2Command({
      Bucket: appConfig.aws.bucketName,
      MaxKeys: 50
    });
    const { Contents } = await s3.send(command);

    const images = Contents ? Contents.map((item) => item.Key) : [];
    return Response.json({ success: true, images });
  } catch (error) {
    return handleAPIError(error);
  }
}
