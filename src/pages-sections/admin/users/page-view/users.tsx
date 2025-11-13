"use client";

import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import Typography from "@mui/material/Typography";
import TableContainer from "@mui/material/TableContainer";

import UserRow from "../components/user-row";
import Pagination from "components/pagination";
import { TableColDef, TableDataNotFound, TableHeader } from "components/data-table";
import SearchBar from "pages-sections/admin/search-bar";

const tableHeading: TableColDef[] = [
  { id: "name", label: "Name", align: "left" },
  { id: "role", label: "Role", align: "left" },
  { id: "email", label: "Email", align: "left" },
  { id: "verified", label: "Verified", align: "left" },
  { id: "action", label: "Action", align: "center" }
];

interface User {
  id: string;
  role: string;
  email: string;
  image: string | null;
  lastName: string;
  firstName: string;
  isVerified: boolean;
}

interface Props {
  users: User[];
  totalPages: number;
}

export function UsersPageView({ users, totalPages }: Props) {
  const reshapedUsers = users.map((user) => ({
    id: user.id,
    role: user.role,
    email: user.email,
    image: user.image || "",
    verified: user.isVerified,
    name: `${user.firstName} ${user.lastName}`
  }));

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Users
      </Typography>

      <SearchBar
        buttonText="Add User"
        url="/admin/users/create"
        placeholder="Search Users..."
      />

      <Card>
        <TableContainer sx={{ minWidth: 900 }}>
          <Table>
            <TableHeader heading={tableHeading} />

            <TableBody>
              {reshapedUsers.length > 0 ? (
                reshapedUsers.map((user) => <UserRow user={user} key={user.id} />)
              ) : (
                <TableDataNotFound />
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Pagination pageCount={totalPages} sx={{ mb: 4 }} />
      </Card>
    </div>
  );
}
