import { format } from "date-fns/format";
import UserInfoItem from "./user-info-item";
import { StyledRoot } from "./styles";
import User from "models/User.model";

export default function UserInfo({ user }: { user: User }) {
  const { firstName, lastName, dateOfBirth, email, phone } = user;

  return (
    <StyledRoot>
      <UserInfoItem title="First name" value={firstName ?? "N/A"} />
      <UserInfoItem title="Last name" value={lastName ?? "N/A"} />
      <UserInfoItem title="Email" value={email} />
      <UserInfoItem title="Phone" value={phone ?? "N/A"} />

      <UserInfoItem
        title="Birth date"
        value={dateOfBirth ? format(new Date(dateOfBirth), "dd MMM, yyyy") : "N/A"}
      />
    </StyledRoot>
  );
}
