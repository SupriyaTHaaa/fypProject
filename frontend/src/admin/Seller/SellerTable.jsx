import { styled } from "@mui/material/styles";
import { useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import {
  Button,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData("Frozen yoghurt", 159, 6.0, 24, 4.0),
  createData("Ice cream sandwich", 237, 9.0, 37, 4.3),
  createData("Eclair", 262, 16.0, 24, 6.0),
  createData("Cupcake", 305, 3.7, 67, 4.3),
  createData("Gingerbread", 356, 16.0, 49, 3.9),
];

const accountStatuses = [
  {
    status: "PENDING_VERIFICATION",
    title: "Pending Verification",
    description:
      "The account has been created but is waiting for verification of email, documents, or other required information before full access is granted.",
  },
  {
    status: "ACTIVE",
    title: "Active",
    description:
      "The account is fully verified and operational. The user can access all services and features without restrictions",
  },
  {
    status: "SUSPENDED",
    title: "Suspended",
    description:
      "The account has been temporarily disabled due to policy violations, suspicious activity, or other issues. Access is restricted until the issue is resolved.",
  },
  {
    status: "DEACTIVATED",
    title: "Deactivated",
    description:
      "The account has been voluntarily deactivated by the user. It can be reactivated upon request, depending on platform policies.",
  },
  {
    status: "BANNED",
    title: "Banned",
    description:
      "The account has been permanently blocked due to severe or repeated violations of platform rules. The user cannot regain access.",
  },
  {
    status: "CLOSED",
    title: "Closed",
    description:
      "The account has been permanently closed, either by the user or the platform, and all associated data may have been deleted or archived.",
  },
];

export default function SellerTable() {
  const [status, setStatus] = useState(""); // useState directly

  const handleChange = (event) => {
    setStatus(event.target.value);
  };

  return (
    <>
      <div className="pb-5 w-60">
        <FormControl fullWidth>
          <InputLabel id="demo-simple-select-label">Status</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={status}
            label="Status"
            onChange={handleChange}
          >
            {accountStatuses.map((s) => (
              <MenuItem key={s.status} value={s.status}>
                {s.title}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <StyledTableCell>Seller Name</StyledTableCell>
              <StyledTableCell align="right">Email</StyledTableCell>
              <StyledTableCell align="right">Mobile</StyledTableCell>
              <StyledTableCell align="right">Business Name</StyledTableCell>
              <StyledTableCell align="right">Account Status</StyledTableCell>
              <StyledTableCell align="right">Change Status</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <StyledTableRow key={row.name}>
                <StyledTableCell component="th" scope="row">
                  <div>January 26,</div>
                  <div>2025 22:20 PM</div>
                </StyledTableCell>
                <StyledTableCell align="right">{row.calories}</StyledTableCell>
                <StyledTableCell align="right">{row.fat}</StyledTableCell>
                <StyledTableCell align="right">Rs 2500</StyledTableCell>
                <StyledTableCell align="right">Rs 2500</StyledTableCell>
                <StyledTableCell align="right">Rs 2500</StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}

