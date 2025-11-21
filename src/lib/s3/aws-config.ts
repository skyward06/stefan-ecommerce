import { S3Client } from "@aws-sdk/client-s3";
import { appConfig } from "utils/config";

export const s3 = new S3Client({
  region: appConfig.aws.region!,
  ...(appConfig.aws.accessKey && appConfig.aws.secretKey
    ? {
        credentials: {
          accessKeyId: appConfig.aws.accessKey!,
          secretAccessKey: appConfig.aws.secretKey!
        }
      }
    : {})
});
