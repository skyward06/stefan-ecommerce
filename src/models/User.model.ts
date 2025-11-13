import { UserRole } from "@prisma/client";

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  bio?: string;
  image?: string;
  phone?: string;
  address?: string;
  dateOfBirth?: Date;
  isVerified: boolean;
}

export default User;
