"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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

const RegisterPage = () => {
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

  const isProfessional = role === "seller" || role === "agent";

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

  return (
    <div className="flex min-h-screen bg-[#FFF4E6] items-center justify-center p-4">
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-[2.5rem] overflow-hidden shadow-sm">

        {/* Left Side: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <div className="max-w-sm mx-auto w-full">
            <h1 className="text-3xl font-bold text-[#1A3C34] mb-6 text-center md:text-left">
              Signup
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* ── Role selector ── */}
              <div className="space-y-1">
                <Label className="text-xs text-gray-500 uppercase tracking-wide">
                  I want to join as
                </Label>
                <div className="grid grid-cols-3 gap-2">
                  {ROLES.map((r) => (
                    <button
                      key={r.value}
                      type="button"
                      onClick={() => setRole(r.value)}
                      className={`flex flex-col items-center rounded-lg border px-2 py-2.5 text-xs transition-colors cursor-pointer ${
                        role === r.value
                          ? "border-[#5D2A12] bg-[#5D2A12]/10 text-[#5D2A12] font-semibold"
                          : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
                      }`}>
                      <span className="font-semibold">{r.label}</span>
                      <span className="text-[10px] mt-0.5 text-center leading-tight">
                        {r.description}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* ── Full Name ── */}
              <div className="space-y-1">
                <Label className="text-xs text-gray-500 uppercase tracking-wide">
                  Full Name
                </Label>
                <Input
                  placeholder="Your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="border-gray-200 h-10"
                />
              </div>

              {/* ── Email ── */}
              <div className="space-y-1">
                <Label className="text-xs text-gray-500 uppercase tracking-wide">
                  Email
                </Label>
                <Input
                  type="email"
                  placeholder="Business email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="border-gray-200 h-10"
                />
              </div>

              {/* ── Password ── */}
              <div className="space-y-1">
                <Label className="text-xs text-gray-500 uppercase tracking-wide">
                  Password
                </Label>
                <Input
                  type="password"
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="new-password"
                  minLength={8}
                  className="border-gray-200 h-10"
                />
              </div>

              {/* ── Phone ── */}
              <div className="space-y-1">
                <Label className="text-xs text-gray-500 uppercase tracking-wide">
                  Phone number{" "}
                  {!isProfessional && (
                    <span className="normal-case text-gray-400">(optional)</span>
                  )}
                </Label>
                <div className="flex gap-2">
                  <Input
                    className="w-16 h-10 px-2 text-center border-gray-200"
                    defaultValue="+251"
                    readOnly
                  />
                  <Input
                    className="flex-1 h-10 border-gray-200"
                    placeholder="9......"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required={isProfessional}
                  />
                </div>
              </div>

              {/* ── Seller / Agent extra fields ── */}
              {isProfessional && (
                <>
                  {/* National ID number */}
                  <div className="space-y-1">
                    <Label className="text-xs text-gray-500 uppercase tracking-wide">
                      National ID Number <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      placeholder="ID number on your card"
                      value={nationalId}
                      onChange={(e) => setNationalId(e.target.value)}
                      required
                      className="border-gray-200 h-10"
                    />
                  </div>

                  {/* National ID photo */}
                  <div className="space-y-1">
                    <Label className="text-xs text-gray-500 uppercase tracking-wide">
                      National ID Photo <span className="text-red-500">*</span>
                    </Label>
                    <div className="flex items-center gap-3">
                      <label className="flex-1 cursor-pointer">
                        <div className="flex items-center gap-2 h-10 px-3 border border-gray-200 rounded-md bg-gray-50 text-sm text-gray-400">
                          <span className="flex-1 truncate">
                            {nationalIdFile ? nationalIdFile.name : "Upload ID photo"}
                          </span>
                        </div>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={(e) => setNationalIdFile(e.target.files?.[0] ?? null)}
                          required
                          className="hidden"
                        />
                      </label>
                      <span className="text-[10px] text-gray-400 uppercase whitespace-nowrap">
                        {nationalIdFile ? "File selected" : "No file"}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400">JPEG, PNG or WebP · max 5 MB</p>
                  </div>

                  {/* Location */}
                  <div className="space-y-1">
                    <Label className="text-xs text-gray-500 uppercase tracking-wide">
                      Location <span className="text-gray-400 normal-case">(optional)</span>
                    </Label>
                    <Input
                      placeholder="City, Country"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="border-gray-200 h-10"
                    />
                  </div>

                  {/* Seller: Shop name */}
                  {role === "seller" && (
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-500 uppercase tracking-wide">
                        Shop Name <span className="text-gray-400 normal-case">(optional)</span>
                      </Label>
                      <Input
                        placeholder="Your shop name"
                        value={shopName}
                        onChange={(e) => setShopName(e.target.value)}
                        className="border-gray-200 h-10"
                      />
                    </div>
                  )}

                  {/* Agent: City + Operating area */}
                  {role === "agent" && (
                    <>
                      <div className="space-y-1">
                        <Label className="text-xs text-gray-500 uppercase tracking-wide">
                          City <span className="text-gray-400 normal-case">(optional)</span>
                        </Label>
                        <Input
                          placeholder="City you operate in"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="border-gray-200 h-10"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-gray-500 uppercase tracking-wide">
                          Operating Area <span className="text-gray-400 normal-case">(optional)</span>
                        </Label>
                        <Input
                          placeholder="Neighbourhood, district…"
                          value={operatingArea}
                          onChange={(e) => setOperatingArea(e.target.value)}
                          className="border-gray-200 h-10"
                        />
                      </div>
                    </>
                  )}

                  {/* Bio */}
                  <div className="space-y-1">
                    <Label className="text-xs text-gray-500 uppercase tracking-wide">
                      Bio <span className="text-gray-400 normal-case">(optional)</span>
                    </Label>
                    <textarea
                      rows={3}
                      placeholder="Tell buyers a bit about yourself…"
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full rounded-md border border-gray-200 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#5D2A12] transition-colors resize-none"
                    />
                  </div>

                  {/* Years of experience */}
                  <div className="space-y-1">
                    <Label className="text-xs text-gray-500 uppercase tracking-wide">
                      Years of Experience <span className="text-gray-400 normal-case">(optional)</span>
                    </Label>
                    <Input
                      type="number"
                      min={0}
                      max={60}
                      placeholder="0"
                      value={yearsOfExperience}
                      onChange={(e) => setYearsOfExperience(e.target.value)}
                      className="border-gray-200 h-10"
                    />
                  </div>
                </>
              )}

              {/* ── Feedback messages ── */}
              {error && (
                <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                  {error}
                </p>
              )}
              {success && (
                <p className="text-sm text-green-700 bg-green-50 px-3 py-2 rounded-lg">
                  {success} Redirecting to login…
                </p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-[#5D2A12] hover:bg-[#4A210E] text-white h-11 rounded-md mt-2 transition-colors">
                {loading
                  ? isProfessional
                    ? "Uploading & creating account…"
                    : "Creating account…"
                  : "Create Account"}
              </Button>
            </form>

            <p className="mt-4 text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link href="/login" className="text-[#8B4513] font-semibold hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </div>

        {/* Right Side: Decorative Image */}
        <div className="hidden md:block md:w-1/2 relative">
          <div className="absolute inset-0 bg-white rounded-bl-[8rem] overflow-hidden">
            <img
              src="/images/img1.png"
              alt="Artisan"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;