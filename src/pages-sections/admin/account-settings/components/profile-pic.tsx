import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import CameraEnhance from "@mui/icons-material/CameraEnhance";

import FlexBox from "components/flex-box/flex-box";
import useProfilePic from "../hooks/use-profile-pic";
import { ProfilePicProps } from "../types";

export default function ProfilePic({ image }: ProfilePicProps) {
  const { handleChange, uploadFile } = useProfilePic({ image });

  return (
    <Box
      mb={3}
      height="173px"
      overflow="hidden"
      borderRadius="10px"
      position="relative"
      style={{ background: "url(/assets/images/banners/banner-10.png) center/cover" }}
    >
      <Box position="absolute" bottom={20} left={24}>
        <FlexBox alignItems="flex-end">
          <Avatar alt="user" src={uploadFile} sx={{ height: 64, width: 64 }} />

          <IconButton
            size="small"
            component="label"
            color="secondary"
            htmlFor="profile-image"
            sx={{ bgcolor: "grey.300", ml: -2.5 }}
          >
            <CameraEnhance fontSize="small" />
          </IconButton>

          <Box
            type="file"
            display="none"
            accept="image/*"
            component="input"
            id="profile-image"
            onChange={(e) => {
              if (e.target.files?.[0]) handleChange(e.target.files[0]);
            }}
          />
        </FlexBox>
      </Box>
    </Box>
  );
}
