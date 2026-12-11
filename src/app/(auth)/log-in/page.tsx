import { Card, CardContent, CardHeader, FormControl } from "@mui/material";

import { FormHelperText, Input, Label } from "@/components/ui";

import FormLogIn from "./_components/FormLogIn";

export default function Login() {
  return (
    <Card
      className="m-auto flex w-100 flex-col"
      component="main"
      variant="outlined"
      aria-labelledby="sandbox-actions"
    >
      <CardHeader
        title="LOG IN"
        subheader="Hệ quản trị quản lý lớp học"
        className="text-center"
        slotProps={{ title: { component: "h1", id: "sandbox-actions" } }}
      />
      <CardContent className="grid">
        <FormLogIn />
      </CardContent>
    </Card>
  );
}
