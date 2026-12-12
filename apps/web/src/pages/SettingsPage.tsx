import { useState, type FormEvent } from "react";
import { Button, Card, Notice, PageHeader, TextField } from "@crewdesk/ui";
import { trackEvent } from "../analytics/pendo";
import { authApi } from "../api/auth";
import { useAuth } from "../auth/AuthContext";

export function SettingsPage() {
  const { user, account, setUser } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSaved(false);
    setError(null);
    try {
      const updated = await authApi.updateProfile({ name, email });
      setUser(updated);
      setSaved(true);
      trackEvent("Profile updated", {
        name_changed: updated.name !== user?.name,
        email_changed: updated.email !== user?.email,
      });
    } catch (e) {
      setError((e as Error).message);
    }
  };

  return (
    <>
      <PageHeader title="Settings" subtitle={`Your profile at ${account?.name}`} />
      <Card title="Your profile">
        <form onSubmit={submit}>
          <TextField label="Name" value={name} onChange={setName} />
          <TextField label="Email" type="email" value={email} onChange={setEmail} />
          <p className="muted">Role: {user?.role}</p>
          <Button type="submit">Save profile</Button>
        </form>
      </Card>
      {saved && <Notice kind="success">Profile saved.</Notice>}
      {error && <Notice kind="error">{error}</Notice>}
    </>
  );
}
