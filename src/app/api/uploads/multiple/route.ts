import path from "path";
import { PutObjectCommand } from "@aws-sdk/client-s3";

import { getS3Url, s3 } from "lib/s3";
import { APIError, handleAPIError } from "lib/errors";
import { appConfig } from "utils/config";
import { checkUserLoggedIn } from "app/api/check-user-role";

const MAX_FILES = 10;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

async function processFile(file: File) {
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new APIError(`File type ${file.type} not allowed`);
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new APIError(`File size exceeds ${MAX_FILE_SIZE / 1024 / 1024}MB limit`);
  }

  const fileBuffer = Buffer.from(await file.arrayBuffer());
  const extName = path.extname(file.name);

  const fileName = file.name
    .replace(extName, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "-"); // Better sanitization

  const updatedFileName = `${fileName}-${Date.now()}${extName}`;

  const command = new PutObjectCommand({
    Body: fileBuffer,
    Key: updatedFileName,
    ContentType: file.type,
    Bucket: appConfig.aws.bucketName,
    CacheControl: "max-age=31536000" // 1 year cache
  });

  await s3.send(command);

  return getS3Url(updatedFileName);
}

export async function POST(req: Request) {
  try {
    const isLoggedIn = await checkUserLoggedIn();
    if (!isLoggedIn) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const formData = await req.formData();
    const files = formData.getAll("files") as File[];

    if (files.length === 0) {
      throw new APIError("File is required!");
    }

    if (files.length > MAX_FILES) {
      throw new APIError(`Maximum ${MAX_FILES} files allowed`);
    }

    const uploadedFiles = await Promise.all(files.map((file) => processFile(file)));

    return Response.json({ success: true, urls: uploadedFiles });
  } catch (error) {
    return handleAPIError(error);
  }
}
