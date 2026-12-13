import { Lightbulb } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export function LeadForm({
  name,
  email,
  submitted,
  onNameChange,
  onEmailChange,
  onSubmit,
  onBack,
}: {
  name: string;
  email: string;
  submitted: boolean;
  onNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onSubmit: () => void;
  onBack: () => void;
}) {
  const nameError = submitted && name.trim().length < 2;
  const emailError = submitted && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return (
    <main className="app-shell">
      <Card className="screen-card form-card">
        <CardHeader>
          <div className="brand-mark">
            <Lightbulb size={20} /> BelajarPas
          </div>
          <p className="eyebrow">Hampir selesai</p>
          <CardTitle>Satu langkah lagi!</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              onSubmit();
            }}
            noValidate
          >
            <div className="field">
              <Label htmlFor="name">Nama</Label>
              <Input
                id="name"
                value={name}
                onChange={(event) => onNameChange(event.target.value)}
                aria-invalid={nameError}
              />
              {nameError && <p className="error">Nama minimal 2 karakter.</p>}
            </div>
            <div className="field">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(event) => onEmailChange(event.target.value)}
                aria-invalid={emailError}
              />
              {emailError && (
                <p className="error">Masukkan email yang valid.</p>
              )}
            </div>
            <p className="form-note">
              Ini demo. Data kamu tidak disimpan atau dikirim.
            </p>
            <Button type="submit" size="lg" className="full-button">
              Tampilkan Hasil
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="full-button"
              onClick={onBack}
            >
              Kembali
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
