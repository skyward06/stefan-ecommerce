export interface User {
  bio: string;
  phone: string;
  image: string;
  lastName: string;
  firstName: string;
  dateOfBirth: Date | null;
}

export interface AccountFormProps {
  user: User;
}

export interface ProfilePicProps {
  image: string;
}
