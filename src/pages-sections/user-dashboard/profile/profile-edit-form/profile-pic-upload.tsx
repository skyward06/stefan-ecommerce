import { useState } from "react";

import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import CameraEnhance from "@mui/icons-material/CameraEnhance";
import CircularProgress from "@mui/material/CircularProgress";

import useToast from "hooks/useToast";
import FlexBox from "components/flex-box/flex-box";
import { fileUpload } from "services/uploads";
import apiClient from "lib/api";

export default function ProfilePicUpload({ userImage }: { userImage: string }) {
  const { errorToast } = useToast();
  const [uploading, setUploading] = useState(false);

  const handleChange = async (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append("file", file);
      const { data } = await fileUpload(formData);
      apiClient.patch("/users/profile", { image: data.url });
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An unknown error occurred";
      errorToast(errorMessage);
    } finally {
      setUploading(false);
    }
  };

  return (
    <FlexBox
      sx={{
        marginBottom: "1rem",
        alignItems: "flex-end",
        ".MuiAvatar-root": { height: 80, width: 80 },
        ".pic-holder": {
          position: "relative",
          ".icon-btn": {
            inset: 0,
            zIndex: 2,
            opacity: 0,
            color: "white",
            position: "absolute",
            transition: "all 250ms ease-in-out"
          },
          ":before": {
            zIndex: 1,
            opacity: 0,
            content: '""',
            width: "100%",
            height: "100%",
            borderRadius: 4,
            position: "absolute",
            backgroundColor: "black",
            transition: "all 250ms ease-in-out"
          },
          ":hover": {
            ".icon-btn": { opacity: 1 },
            ":before": { opacity: 0.4 }
          }
        }
      }}
    >
      <div className="pic-holder">
        {uploading ? (
          <Avatar variant="rounded">
            <CircularProgress size={30} />
          </Avatar>
        ) : (
          <Avatar variant="rounded" alt="user" src={userImage} />
        )}

        <IconButton
          size="small"
          component="label"
          color="secondary"
          htmlFor="profile-image"
          className="icon-btn"
        >
          <CameraEnhance fontSize="small" color="inherit" />
        </IconButton>
      </div>

      <Box
        type="file"
        display="none"
        accept="image/*"
        component="input"
        id="profile-image"
        onChange={(e) => handleChange(e.target.files)}
      />
    </FlexBox>
  );
}
