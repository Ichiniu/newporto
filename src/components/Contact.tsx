"use client";

import React, { useRef, useState } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { portfolioData } from "@/data/portfolio";
import { Mail, MapPin, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/ui/Icons";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export const Contact = () => {
  const { lang, t } = useLanguage();
  const { email, location, github, linkedin, instagram } = portfolioData[lang].personalInfo;

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [formError, setFormError] = useState("");
  const captcha = useRef<HCaptcha>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const submitting = useRef(false);

  const isEmailValid = (val: string) => /^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(val.trim());

  const handleMessageInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData({ ...formData, message: e.target.value });
    const el = e.target;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setHasAttemptedSubmit(true);
    if (submitting.current || new FormData(e.currentTarget).get("botcheck")) return;

    const name = formData.name.trim();
    const message = formData.message.trim();
    const emailTrimmed = formData.email.trim();
    setFormError("");

    if (!name || !message || name.length > 100 || message.length > 5000 || emailTrimmed.length > 254) {
      setFormError(lang === "id" ? "Lengkapi nama, email, dan pesan sesuai batas kolom." : "Please complete all fields within the limits.");
      return;
    }

    if (!isEmailValid(emailTrimmed)) {
      setFormError(lang === "id" ? "Alamat email harus menggunakan domain @gmail.com" : "Email must use @gmail.com domain");
      return;
    }

    if (!captchaToken) {
      setFormError(lang === "id" ? "Selesaikan verifikasi keamanan terlebih dahulu." : "Please complete the security check first.");
      return;
    }

    const token = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_TOKEN;
    if (!token || token === "MASUKKAN_ACCESS_KEY_WEB3FORMS_DISINI") {
      setFormError(lang === "id" ? "Form belum tersedia. Silakan hubungi melalui email." : "The form is unavailable. Please contact me by email.");
      return;
    }

    submitting.current = true;
    setIsSending(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        signal: AbortSignal.timeout(15000),
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: token,
          name,
          email: emailTrimmed,
          message,
          botcheck: false,
          "h-captcha-response": captchaToken,
          subject: lang === "id" ? `Pesan Baru Portofolio dari ${name}` : `New Portfolio Message from ${name}`,
          from_name: lang === "id" ? "Developer Portofolio" : "Portfolio Developer",
        }),
      });

      const result = await response.json();
      if (response.ok && result.success === true) {
        setIsSent(true);
        setFormData({ name: "", email: "", message: "" });
        if (messageRef.current) messageRef.current.style.height = "auto";
        setHasAttemptedSubmit(false);
      } else {
        setFormError(lang === "id" ? "Pesan belum terkirim. Verifikasi ulang lalu coba lagi, atau hubungi melalui email." : "Your message was not sent. Verify again and retry, or contact me by email.");
      }
    } catch {
      setFormError(lang === "id"
        ? "Koneksi bermasalah atau terlalu lama. Silakan coba lagi atau hubungi melalui email."
        : "The connection failed or timed out. Please retry or contact me by email.");
    } finally {
      submitting.current = false;
      setIsSending(false);
      setCaptchaToken("");
      captcha.current?.resetCaptcha();
    }
  };

  return (
    <section id="contact" className="py-16 md:py-28 px-4 sm:px-6 md:px-12 xl:px-24 relative overflow-hidden bg-[var(--color-bg)]">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">

          {/* Kolom Kiri: Pernyataan Ringkas di Kiri Atas & Info Kontak Minimal di Bawah */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div className="space-y-3">
              <h2 className="text-sm sm:text-base font-medium tracking-wide text-[var(--color-text)] uppercase leading-relaxed">
                {lang === "id" ? (
                  <>
                    BERSAMA KITA WUJUDKAN.<br />
                    CERITAKAN APA YANG SEDANG ANDA KERJAKAN.
                  </>
                ) : (
                  <>
                    WITH US IT HAPPENS.<br />
                    TELL US WHAT YOU&apos;RE WORKING ON.
                  </>
                )}
              </h2>
            </div>

            {/* Info Kontak & Sosial Media Minimal */}
            <div className="space-y-4 pt-6 border-t border-[var(--color-surface-soft)]">
              <div className="flex flex-col gap-2.5 font-mono text-xs sm:text-sm">
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2.5 min-h-[44px] text-[var(--color-text)] hover:text-[var(--color-primary-hover)] transition-colors w-fit"
                  id="link-mail-direct"
                >
                  <Mail className="w-4 h-4 text-[var(--color-primary-hover)] shrink-0" />
                  <span className="underline underline-offset-4">{email}</span>
                </a>

                <div className="inline-flex items-center gap-2.5 text-[var(--color-text)]/80">
                  <MapPin className="w-4 h-4 text-[var(--color-primary-hover)] shrink-0" />
                  <span>{location}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-[var(--color-surface-soft)] hover:border-[var(--color-primary-hover)] hover:bg-[var(--color-surface-soft)] text-[var(--color-text)] transition-all"
                  title="GitHub Profile"
                  aria-label="GitHub Profile"
                  id="link-github-contact"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-[var(--color-surface-soft)] hover:border-[var(--color-primary-hover)] hover:bg-[var(--color-surface-soft)] text-[var(--color-text)] transition-all"
                  title="LinkedIn Profile"
                  aria-label="LinkedIn Profile"
                  id="link-linkedin-contact"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                {instagram && (
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-[var(--color-surface-soft)] hover:border-[var(--color-primary-hover)] hover:bg-[var(--color-surface-soft)] text-[var(--color-text)] transition-all"
                    title="Instagram Profile"
                    aria-label="Instagram Profile"
                    id="link-instagram-contact"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Form Minimalis Garis Bawah */}
          <div className="lg:col-span-7">
            {isSent ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-8 flex flex-col items-start gap-5 text-left"
              >
                <div className="p-3 rounded-full bg-surface-soft text-[var(--color-primary-hover)]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold uppercase tracking-tight text-[var(--color-text)]">
                  {t("messageSent")}
                </h3>
                <p className="text-[var(--color-text)]/80 max-w-md font-sans">
                  {t("messageSentDesc")}
                </p>
                <button
                  type="button"
                  id="btn-send-another"
                  onClick={() => setIsSent(false)}
                  className="mt-2 inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full border border-[var(--color-text)] text-[var(--color-text)] hover:bg-[var(--color-text)] hover:text-[var(--color-bg)] transition-all font-mono text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  <span>{t("sendAnother")}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-busy={isSending} className="flex flex-col gap-9 md:gap-11">
                <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" autoComplete="off" />

                {/* Field 1: YOUR NAME */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="input-name" className="text-xs font-mono font-medium text-[var(--color-text)] uppercase tracking-wider">
                    {lang === "id" ? "NAMA ANDA" : "YOUR NAME"}
                  </label>
                  <div className="border-b border-[var(--color-text)]/35 focus-within:border-[var(--color-text)] transition-colors">
                    <input
                      type="text"
                      id="input-name"
                      maxLength={100}
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-transparent border-0 py-2.5 text-sm md:text-base text-[var(--color-text)] outline-none font-sans"
                    />
                  </div>
                  {hasAttemptedSubmit && !formData.name.trim() && (
                    <span role="alert" className="text-xs text-red-500 font-mono flex items-center gap-1 mt-1">
                      • {lang === "id" ? "Bidang ini wajib diisi" : "This field is required"}
                    </span>
                  )}
                </div>

                {/* Field 2: YOUR EMAIL */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="input-email" className="text-xs font-mono font-medium text-[var(--color-text)] uppercase tracking-wider">
                    {lang === "id" ? "EMAIL ANDA" : "YOUR EMAIL"}
                  </label>
                  <div className="border-b border-[var(--color-text)]/35 focus-within:border-[var(--color-text)] transition-colors">
                    <input
                      type="email"
                      id="input-email"
                      maxLength={254}
                      required
                      pattern="^[a-zA-Z0-9._%+-]+@gmail\.com$"
                      title={lang === "id" ? "Alamat email harus menggunakan domain @gmail.com" : "Email must use @gmail.com domain"}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent border-0 py-2.5 text-sm md:text-base text-[var(--color-text)] outline-none font-sans"
                    />
                  </div>
                  {hasAttemptedSubmit && (
                    !formData.email.trim() ? (
                      <span role="alert" className="text-xs text-red-500 font-mono flex items-center gap-1 mt-1">
                        • {lang === "id" ? "Bidang ini wajib diisi" : "This field is required"}
                      </span>
                    ) : !isEmailValid(formData.email) ? (
                      <span role="alert" className="text-xs text-red-500 font-mono flex items-center gap-1 mt-1">
                        • {lang === "id" ? "Email harus menggunakan @gmail.com" : "Email must use @gmail.com domain"}
                      </span>
                    ) : null
                  )}
                </div>

                {/* Field 3: YOUR PROJECT IS ABOUT */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="input-message" className="text-xs font-mono font-medium text-[var(--color-text)] uppercase tracking-wider">
                    {lang === "id" ? "PROYEK / PESAN ANDA" : "YOUR PROJECT IS ABOUT"}
                  </label>
                  <div className="border-b border-[var(--color-text)]/35 focus-within:border-[var(--color-text)] transition-colors">
                    <textarea
                      ref={messageRef}
                      id="input-message"
                      maxLength={5000}
                      required
                      rows={1}
                      value={formData.message}
                      onChange={handleMessageInput}
                      className="w-full bg-transparent border-0 py-2.5 text-sm md:text-base text-[var(--color-text)] outline-none font-sans resize-none overflow-hidden block"
                    />
                  </div>
                  {hasAttemptedSubmit && !formData.message.trim() && (
                    <span role="alert" className="text-xs text-red-500 font-mono flex items-center gap-1 mt-1">
                      • {lang === "id" ? "Bidang ini wajib diisi" : "This field is required"}
                    </span>
                  )}
                </div>

                {/* Bottom Row: Security Bot Check (Kiri) sejajar dengan Tombol Pill Kirim (Kanan) */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-2">
                  <div className="space-y-3 min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <ShieldCheck className="w-4 h-4 text-[var(--color-primary-hover)] shrink-0" />
                      <span className="text-xs font-mono font-medium uppercase tracking-wider text-[var(--color-text)]">
                        {lang === "id" ? "VERIFIKASI KEAMANAN" : "SECURITY CHECK"}
                      </span>
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono transition-all ${
                        captchaToken
                          ? "bg-[var(--color-primary-hover)] text-white font-medium"
                          : "bg-[var(--color-surface-soft)] text-[var(--color-text)]"
                      }`}>
                        {captchaToken ? (
                          <>
                            <CheckCircle2 className="w-3 h-3 text-white" />
                            <span>{lang === "id" ? "Terverifikasi" : "Verified"}</span>
                          </>
                        ) : (
                          <>
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                            <span>{lang === "id" ? "Wajib" : "Required"}</span>
                          </>
                        )}
                      </span>
                    </div>

                    <div className="overflow-x-auto py-1">
                      <HCaptcha
                        ref={captcha}
                        sitekey="50b2fe65-b00b-4b9e-ad62-3ba471098be2"
                        reCaptchaCompat={false}
                        size="normal"
                        languageOverride={lang}
                        onVerify={(value) => { setCaptchaToken(value); setFormError(""); }}
                        onExpire={() => setCaptchaToken("")}
                        onError={() => {
                          setCaptchaToken("");
                          setFormError(lang === "id" ? "Verifikasi gagal dimuat. Muat ulang halaman atau hubungi melalui email." : "Verification could not load. Reload the page or contact me by email.");
                        }}
                      />
                    </div>
                  </div>

                  <button
                    id="btn-submit-contact"
                    type="submit"
                    disabled={isSending}
                    className="self-end shrink-0 inline-flex items-center justify-center gap-2.5 px-7 py-3 min-h-[44px] rounded-full bg-[var(--color-text)] text-[var(--color-bg)] hover:bg-[var(--color-primary-hover)] active:scale-95 disabled:opacity-50 transition-all cursor-pointer font-mono text-xs sm:text-sm font-bold uppercase tracking-wider shadow-sm group"
                  >
                    <span>
                      {isSending
                        ? (lang === "id" ? "MENGIRIM..." : "SENDING...")
                        : (lang === "id" ? "KIRIM" : "SEND")}
                    </span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {formError && (
                  <p role="alert" className="text-xs text-red-500 font-mono">
                    {formError}
                  </p>
                )}

              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
