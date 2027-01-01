"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Loader2,
  Mail,
  Send,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const interestOptions = [
  { id: "ruang-tulis", label: "Ruang Tulis (Platform Esai)" },
  { id: "ruang-pulih", label: "Ruang Pulih (Penyembuhan Diri)" },
  { id: "ruang-karya", label: "Ruang Karya (Ekspresi Komunitas)" },
  { id: "email-komunitas", label: "Email @terasmakna.id" },
] as const;

function WaitlistFormInner() {
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [preferredUsername, setPreferredUsername] = useState("");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "Ruang Tulis (Platform Esai)",
  ]);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const param = searchParams.get("interest");
    if (!param) return;
    const match = interestOptions.find((opt) => opt.id === param);
    if (match) {
      setSelectedInterests([match.label]);
    }
  }, [searchParams]);

  const toggleInterest = (label: string) => {
    setErrorMessage("");
    setStatus("idle");
    setSelectedInterests((prev) =>
      prev.includes(label) ? prev.filter((i) => i !== label) : [...prev, label]
    );
  };

  const buildMailtoHref = () => {
    const cleanName = name.trim() || "(Belum diisi)";
    const cleanEmail = email.trim() || "(Belum diisi)";
    const cleanUser = preferredUsername.trim()
      ? `${preferredUsername.trim().toLowerCase()}@terasmakna.id`
      : "(Belum diusulkan)";
    const subject = encodeURIComponent(
      `Daftar Tunggu Ekosistem Teras Makna — ${cleanName}`
    );
    const body = encodeURIComponent(
      `Halo Teras Makna,\n\nSaya ingin bergabung dalam daftar tunggu ekosistem digital:\n\nNama: ${cleanName}\nEmail: ${cleanEmail}\nUsulan Email Komunitas: ${cleanUser}\nMinat Ruang: ${selectedInterests.join(", ")}\n\nSalam hangat!`
    );
    return `mailto:${siteConfig.links.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();

    if (cleanName.length < 2) {
      setErrorMessage("Mohon masukkan nama panggilan minimal 2 huruf.");
      setStatus("error");
      return;
    }

    if (!cleanEmail || !cleanEmail.includes("@")) {
      setErrorMessage("Mohon masukkan alamat email yang valid.");
      setStatus("error");
      return;
    }

    if (selectedInterests.length === 0) {
      setErrorMessage("Pilih minimal satu ruang yang ingin kamu ikuti.");
      setStatus("error");
      return;
    }

    setErrorMessage("");

    // Jika endpoint belum dikonfigurasi, JANGAN tampilkan sukses palsu.
    // Arahkan secara jujur ke email prefilled resmi.
    if (!siteConfig.waitlistEndpoint) {
      window.location.href = buildMailtoHref();
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch(siteConfig.waitlistEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          preferredUsername: preferredUsername.trim()
            ? `${preferredUsername.trim().toLowerCase()}@terasmakna.id`
            : "",
          interests: selectedInterests.join(", "),
        }),
      });
      if (!res.ok) throw new Error("Submission failed");
      setStatus("success");
    } catch {
      setErrorMessage(
        "Maaf, terjadi kendala saat mengirim. Silakan kirim langsung lewat email atau grup Telegram resmi."
      );
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="surface-card flex flex-col items-center justify-center rounded-2xl p-8 text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold-ink)]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
          Terima Kasih, {name.trim()}
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
          Minat kamu telah berhasil dikirim ke tim Teras Makna. Kami akan
          mengabarkan akses awal saat Ruang Tulis, Ruang Pulih, dan Ruang Karya
          resmi dibuka.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setName("");
            setEmail("");
            setPreferredUsername("");
            setSelectedInterests([interestOptions[0].label]);
          }}
          className="mt-6 text-xs font-semibold tracking-wider text-[var(--accent-gold-ink)] uppercase underline-offset-4 hover:underline"
        >
          Daftarkan alamat email lain
        </button>
      </div>
    );
  }

  const isPreviewMailtoMode = !siteConfig.waitlistEndpoint;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="surface-card space-y-5 rounded-3xl p-6 sm:p-8"
    >
      <div>
        <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-ink)]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Daftar Tunggu Ekosistem Digital
        </div>
        <h3 className="mt-2 font-serif text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
          Minat Akses Awal &amp; Usulan Email
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          Untuk diskusi dan informasi kopdar aktif, langsung masuk ke grup
          Telegram. Gunakan formulir ini khusus untuk akses awal platform
          digital &amp; usulan alamat{" "}
          <span className="font-mono text-[var(--accent-gold-ink)]">
            @terasmakna.id
          </span>
          .
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="waitlist-name"
            className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]"
          >
            Nama Panggilan
          </label>
          <input
            id="waitlist-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            placeholder="Misal: Nadia"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)]"
          />
        </div>
        <div>
          <label
            htmlFor="waitlist-email"
            className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]"
          >
            Alamat Email Aktif
          </label>
          <input
            id="waitlist-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            placeholder="nama@email.com"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="waitlist-username"
          className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]"
        >
          Usulan Username Email Komunitas{" "}
          <span className="font-normal text-[var(--text-muted)]">(opsional)</span>
        </label>
        <div className="flex items-center overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] focus-within:border-[var(--accent-gold)]">
          <input
            id="waitlist-username"
            type="text"
            value={preferredUsername}
            onChange={(e) =>
              setPreferredUsername(e.target.value.replace(/[^a-zA-Z0-9._-]/g, ""))
            }
            placeholder="namamu"
            className="w-full bg-transparent px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <span className="shrink-0 border-l border-[var(--border-subtle)] px-3.5 py-2.5 font-mono text-xs text-[var(--accent-gold-ink)]">
            @terasmakna.id
          </span>
        </div>
      </div>

      <fieldset>
        <legend className="mb-2.5 block text-sm font-medium text-[var(--text-secondary)]">
          Ruang yang paling ingin kamu ikuti:
        </legend>
        <div className="flex flex-wrap gap-2">
          {interestOptions.map((item) => {
            const active = selectedInterests.includes(item.label);
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => toggleInterest(item.label)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold-ink)]"
                    : "border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {status === "error" && errorMessage && (
        <p role="alert" className="text-xs font-medium text-[var(--text-error)]">
          {errorMessage}
        </p>
      )}

      {isPreviewMailtoMode && (
        <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]">
          Formulir server otomatis masih dalam persiapan. Tombol di bawah akan
          membuka aplikasi emailmu dengan format pendaftaran yang sudah terisi
          rapi ke <span className="font-mono text-[var(--accent-gold-ink)]">{siteConfig.links.email}</span>.
        </p>
      )}

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <button
          type="submit"
          disabled={status === "submitting"}
          aria-busy={status === "submitting"}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold-ink)] disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Mengirim...
            </>
          ) : isPreviewMailtoMode ? (
            <>
              <Mail className="h-4 w-4 text-[var(--accent-gold-ink)]" aria-hidden="true" />
              Kirim via Email Resmi
            </>
          ) : (
            <>
              <Send className="h-4 w-4 text-[var(--accent-gold-ink)]" aria-hidden="true" />
              Masuk Daftar Tunggu
            </>
          )}
        </button>

        <a
          href={siteConfig.links.telegramCommunity}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-3 text-xs font-semibold text-[var(--accent-gold-ink)] transition-colors hover:bg-[var(--accent-gold-soft)]"
        >
          Atau via Telegram
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <p className="text-center text-xs text-[var(--text-muted)]">
        Tanpa spam. Hanya kabar akses awal platform dan aktivasi akun komunitas.
      </p>
    </form>
  );
}

export function WaitlistForm() {
  return (
    <Suspense
      fallback={
        <div className="surface-card rounded-3xl p-8 text-sm text-[var(--text-muted)]">
          Memuat formulir...
        </div>
      }
    >
      <WaitlistFormInner />
    </Suspense>
  );
}
