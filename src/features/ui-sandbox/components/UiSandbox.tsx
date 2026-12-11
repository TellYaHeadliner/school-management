"use client";

import { useState } from "react";

import { Bell, Check, FlaskConical } from "lucide-react";
import { toast } from "sonner";

import {
  Alert,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Divider,
  FormControl,
  FormHelperText,
  IconButton,
  Input,
  Label,
  Snackbar
} from "@/ui";
import { ProfilePreview } from "@/features/ui-sandbox/components/ProfilePreview";
import { StudentTablePreview } from "@/features/ui-sandbox/components/StudentTablePreview";

export function UiSandbox(): React.JSX.Element {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <section
      aria-labelledby="sandbox-title"
      className="container mx-auto max-w-5xl space-y-6 px-4 pt-12 pb-20 sm:px-6 sm:pt-16"
    >
      <header className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <FlaskConical className="size-4" aria-hidden="true" />
          Material UI
        </div>
        <h1 id="sandbox-title" className="text-4xl font-semibold tracking-tight sm:text-5xl">
          UI Sandbox
        </h1>
        <p className="max-w-xl text-muted-foreground">
          Try the shared components, check form validation, and sort through a sample student
          directory.
        </p>
      </header>

      <Divider />

      <div className="grid items-start gap-5 md:grid-cols-2">
        <Card component="section" variant="outlined" aria-labelledby="sandbox-actions">
          <CardHeader
            title="Buttons & feedback"
            subheader="Try a button variant or toggle its loading state."
            slotProps={{ title: { component: "h2", id: "sandbox-actions" } }}
          />
          <CardContent className="grid gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="contained"
                loading={loading}
                loadingPosition="start"
                startIcon={<Check className="size-4" />}
                onClick={() => setMessage("Primary action completed.")}
              >
                Primary
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                aria-pressed={loading}
                onClick={() => setLoading((current) => !current)}
              >
                {loading ? "Stop loading" : "Start loading"}
              </Button>
              <Button variant="text" size="small" disabled>
                Disabled
              </Button>
            </div>
            <Divider textAlign="left">Notifications</Divider>
            <Alert severity="info" variant="outlined">
              Try the bell for a MUI snackbar or use the toast action below.
            </Alert>
          </CardContent>
          <CardActions className="px-4 pb-4">
            <IconButton
              aria-label="Show snackbar"
              color="primary"
              onClick={() => setMessage("You opened the MUI snackbar.")}
            >
              <Bell size={18} aria-hidden="true" />
            </IconButton>
            <Button variant="text" onClick={() => toast.success("You opened a Sonner toast.")}>
              Show toast
            </Button>
          </CardActions>
        </Card>

        <Card component="section" variant="outlined" aria-labelledby="sandbox-fields">
          <CardHeader
            title="Inputs & validation"
            subheader="Submit empty fields to see the validation messages."
            slotProps={{ title: { component: "h2", id: "sandbox-fields" } }}
          />
          <CardContent className="grid gap-4">
            <ProfilePreview onSave={(name) => setMessage(`Preview saved for ${name}.`)} />
            <Divider />
            <FormControl variant="standard" disabled>
              <Label htmlFor="sandbox-student-id">Student ID</Label>
              <Input id="sandbox-student-id" value="S001" aria-describedby="sandbox-student-help" />
              <FormHelperText id="sandbox-student-help">Assigned by the school.</FormHelperText>
            </FormControl>
          </CardContent>
        </Card>

        <Card
          component="section"
          variant="outlined"
          aria-labelledby="sandbox-table"
          className="md:col-span-2"
        >
          <CardHeader
            title="Student directory"
            subheader="Sort by name or use the page controls to see more records."
            slotProps={{ title: { component: "h2", id: "sandbox-table" } }}
          />
          <StudentTablePreview />
        </Card>
      </div>

      <Snackbar
        key={message}
        open={Boolean(message)}
        autoHideDuration={4000}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        onClose={(_, reason) => {
          if (reason !== "clickaway") setMessage("");
        }}
      >
        <Alert severity="success" variant="filled" onClose={() => setMessage("")}>
          {message}
        </Alert>
      </Snackbar>
    </section>
  );
}
