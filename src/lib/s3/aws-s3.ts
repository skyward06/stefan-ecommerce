import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import { appConfig } from "utils/config";
import { s3 } from "./aws-config";

export async function deleteObject(key: string) {
  const command = new DeleteObjectCommand({
    Key: key,
    Bucket: appConfig.aws.bucketName!
  });

  await s3.send(command);
}

export function getS3Url(name: string) {
  // return `https://${appConfig.aws.bucketName}.s3.${appConfig.aws.region}.amazonaws.com/${name}`;
  return `https://${appConfig.aws.domain}/${name}`;
}

export function getKeyFromUrl(url: string) {
  try {
    const urlObj = new URL(url);
    const key = urlObj.pathname.substring(1);

    if (!key) {
      throw new Error("Invalid S3 URL: no key found");
    }

    return key;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to extract key from S3 URL";
    throw new Error(errorMessage);
  }
}
