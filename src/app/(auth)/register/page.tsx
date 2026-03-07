"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

type Role = "buyer" | "seller" | "agent";

const ROLES: { value: Role; label: string; description: string }[] = [
  {
    value: "buyer",
    label: "Buyer",
    description: "Browse and purchase products & services",
  },
  {
    value: "seller",
    label: "Seller",
    description: "Sell your products in the marketplace",
  },
  {
    value: "agent",
    label: "Agent",
    description: "Represent sellers and earn commission",
  },
];

export default function RegisterPage() {
  const router = useRouter();

  // ── Shared fields ──
  const [role, setRole] = useState<Role>("buyer");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");

  // ── Seller / Agent fields ──
  const [nationalId, setNationalId] = useState("");
  const [nationalIdFile, setNationalIdFile] = useState<File | null>(null);
  const [location, setLocation] = useState("");
  const [shopName, setShopName] = useState("");
  const [bio, setBio] = useState("");
  const [yearsOfExperience, setYearsOfExperience] = useState("");

  // ── Agent-only fields ──
  const [city, setCity] = useState("");
  const [operatingArea, setOperatingArea] = useState("");

  // ── UI state ──
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      let nationalIdImagePath: string | null = null;

      // ── Upload national ID image first (seller / agent) ──
      if ((role === "seller" || role === "agent") && nationalIdFile) {
        const fd = new FormData();
        fd.append("file", nationalIdFile);
        const uploadRes = await fetch("/api/upload/national-id", {
          method: "POST",
          body: fd,
        });
        const uploadData = await uploadRes.json();
        if (!uploadRes.ok) {
          setError(uploadData.error || "Failed to upload National ID photo");
          return;
        }
        nationalIdImagePath = uploadData.data.path as string;
      }

      // ── Submit registration ──
      const payload: Record<string, unknown> = {
        full_name: fullName,
        email,
        password,
        role,
        phone: phone || undefined,
        location: location || undefined,
        national_id: nationalId || undefined,
        national_id_image: nationalIdImagePath || undefined,
        shop_name: shopName || undefined,
        bio: bio || undefined,
        years_of_experience: yearsOfExperience
          ? Number(yearsOfExperience)
          : undefined,
        city: city || undefined,
        operating_area: operatingArea || undefined,
      };

      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }

      setSuccess(data.data.message);
      setTimeout(() => router.push("/login"), 2000);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const isProfessional = role === "seller" || role === "agent";

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/40 px-4 py-10">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-semibold">
            Create an account
          </CardTitle>
          <CardDescription>Join the YESUA marketplace</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* ── Role selector ── */}
            <div className="flex flex-col gap-2">
              <Label>I want to join as</Label>
              <div className="grid grid-cols-3 gap-2">
                {ROLES.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setRole(r.value)}
                    className={`flex flex-col items-center rounded-lg border px-3 py-3 text-sm transition-colors cursor-pointer ${
                      role === r.value
                        ? "border-primary bg-primary/10 text-primary font-medium"
                        : "border-border bg-background text-muted-foreground hover:bg-muted"
                    }`}>
                    <span className="font-semibold">{r.label}</span>
                    <span className="text-xs mt-0.5 text-center leading-tight">
                      {r.description}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* ── Basic fields ── */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="full_name">Full Name</Label>
              <Input
                id="full_name"
                placeholder="Your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="new-password"
                minLength={8}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="phone">
                Phone{" "}
                {isProfessional ? (
                  <span className="text-destructive">*</span>
                ) : (
                  <span className="text-muted-foreground">(optional)</span>
                )}
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1 234 567 8900"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required={isProfessional}
              />
            </div>

            {/* ── Seller / Agent extra fields ── */}
            {isProfessional && (
              <>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="national_id">
                    National ID Number{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="national_id"
                    placeholder="ID number on your card"
                    value={nationalId}
                    onChange={(e) => setNationalId(e.target.value)}
                    required
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="national_id_image">
                    National ID Photo{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="national_id_image"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) =>
                      setNationalIdFile(e.target.files?.[0] ?? null)
                    }
                    required
                    className="cursor-pointer"
                  />
                  <p className="text-xs text-muted-foreground">
                    JPEG, PNG or WebP · max 5 MB
                  </p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="location">
                    Location{" "}
                    <span className="text-muted-foreground">(optional)</span>
                  </Label>
                  <Input
                    id="location"
                    placeholder="City, Country"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>

                {role === "seller" && (
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="shop_name">
                      Shop Name{" "}
                      <span className="text-muted-foreground">(optional)</span>
                    </Label>
                    <Input
                      id="shop_name"
                      placeholder="Your shop name"
                      value={shopName}
                      onChange={(e) => setShopName(e.target.value)}
                    />
                  </div>
                )}

                {role === "agent" && (
                  <>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="city">
                        City{" "}
                        <span className="text-muted-foreground">
                          (optional)
                        </span>
                      </Label>
                      <Input
                        id="city"
                        placeholder="City you operate in"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="operating_area">
                        Operating Area{" "}
                        <span className="text-muted-foreground">
                          (optional)
                        </span>
                      </Label>
                      <Input
                        id="operating_area"
                        placeholder="Neighbourhood, district…"
                        value={operatingArea}
                        onChange={(e) => setOperatingArea(e.target.value)}
                      />
                    </div>
                  </>
                )}

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="bio">
                    Bio{" "}
                    <span className="text-muted-foreground">(optional)</span>
                  </Label>
                  <textarea
                    id="bio"
                    rows={3}
                    placeholder="Tell buyers a bit about yourself…"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 outline-none transition-colors resize-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="years_of_experience">
                    Years of Experience{" "}
                    <span className="text-muted-foreground">(optional)</span>
                  </Label>
                  <Input
                    id="years_of_experience"
                    type="number"
                    min={0}
                    max={60}
                    placeholder="0"
                    value={yearsOfExperience}
                    onChange={(e) => setYearsOfExperience(e.target.value)}
                  />
                </div>
              </>
            )}

            {error && (
              <p className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-lg">
                {error}
              </p>
            )}

            {success && (
              <p className="text-sm text-green-700 bg-green-50 dark:text-green-400 dark:bg-green-950/30 px-3 py-2 rounded-lg">
                {success} Redirecting to login…
              </p>
            )}

            <Button type="submit" className="w-full mt-1" disabled={loading}>
              {loading
                ? isProfessional
                  ? "Uploading & creating account…"
                  : "Creating account…"
                : "Create account"}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-primary underline-offset-4 hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
