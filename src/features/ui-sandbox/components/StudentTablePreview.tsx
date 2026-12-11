"use client";

import { useState } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel
} from "@/ui";

const students = [
  { id: "S001", name: "Alex Rivera", grade: 10, attendance: "98%" },
  { id: "S002", name: "Jordan Lee", grade: 11, attendance: "95%" },
  { id: "S003", name: "Riley Patel", grade: 10, attendance: "97%" },
  { id: "S004", name: "Sam Chen", grade: 12, attendance: "99%" },
  { id: "S005", name: "Taylor Nguyen", grade: 11, attendance: "96%" }
] as const;

const rowsPerPage = 3;

export function StudentTablePreview(): React.JSX.Element {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState<"asc" | "desc">("asc");
  const orderedStudents = direction === "asc" ? students : [...students].reverse();
  const visibleStudents = orderedStudents.slice(page * rowsPerPage, (page + 1) * rowsPerPage);

  function toggleSort(): void {
    setDirection((current) => (current === "asc" ? "desc" : "asc"));
    setPage(0);
  }

  return (
    <TableContainer>
      <Table size="small" aria-label="Sample student directory">
        <TableHead>
          <TableRow>
            <TableCell scope="col">Student ID</TableCell>
            <TableCell scope="col" sortDirection={direction}>
              <TableSortLabel active direction={direction} onClick={toggleSort}>
                Name
              </TableSortLabel>
            </TableCell>
            <TableCell scope="col" align="right">
              Grade
            </TableCell>
            <TableCell scope="col" align="right">
              Attendance
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {visibleStudents.map((student) => (
            <TableRow key={student.id} hover>
              <TableCell>{student.id}</TableCell>
              <TableCell component="th" scope="row">
                {student.name}
              </TableCell>
              <TableCell align="right">{student.grade}</TableCell>
              <TableCell align="right">{student.attendance}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TablePagination
              colSpan={4}
              count={students.length}
              page={page}
              rowsPerPage={rowsPerPage}
              rowsPerPageOptions={[rowsPerPage]}
              onPageChange={(_, nextPage) => setPage(nextPage)}
            />
          </TableRow>
        </TableFooter>
      </Table>
    </TableContainer>
  );
}
