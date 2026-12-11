"use client";

import React, { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { sendEmail } from "@/app/actions/send-email";
import {
  FiCheck,
  FiX,
  FiUploadCloud,
  FiSend,
  FiAlertCircle,
} from "react-icons/fi";
import { useI18n } from "@/i18n/LocaleProvider";

interface ContactFormInputs {
  fullName: string;
  email: string;
  phoneRegion: string;
  phone: string;
  company: string;
  projectType: string;
  estimatedBudget: string;
  deliveryDeadline: string;
  hasCodeBase: string;
  hasDomain: string;
  projectDescription: string;
  howDidYouKnowUs: string;
  honeypot: string;
}

const ProfessionalContactForm = () => {
  const { dict } = useI18n();
  const f = dict.form;
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
  const MAX_FILES = 5;

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<ContactFormInputs>({
    defaultValues: {
      fullName: "",
      email: "",
      phoneRegion: "+54 (AR)",
      phone: "",
      company: "",
      projectType: "",
      estimatedBudget: "",
      deliveryDeadline: "",
      hasCodeBase: "",
      hasDomain: "",
      projectDescription: "",
      howDidYouKnowUs: "",
      honeypot: "",
    },
  });

  const projectDescriptionValue = watch("projectDescription") || "";

  const ALLOWED_EXTENSIONS = [".pdf", ".png", ".jpg", ".jpeg", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".txt"];
  const ALLOWED_MIME = new Set([
    "application/pdf",
    "image/png",
    "image/jpeg",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/vnd.ms-powerpoint",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    "text/plain",
  ]);

  const validateAndAddFiles = (incoming: File[]) => {
    const newFiles = Array.from(incoming);
    if (uploadedFiles.length + newFiles.length > MAX_FILES) {
      setErrorMessage(f.maxFiles.replace("{max}", String(MAX_FILES)));
      setStatus("error");
      return;
    }
    const tooBig = newFiles.some((file) => file.size > MAX_FILE_SIZE);
    if (tooBig) {
      setErrorMessage(f.tooBig);
      setStatus("error");
      return;
    }
    const invalidType = newFiles.some((file) => {
      const name = file.name.toLowerCase();
      const extOk = ALLOWED_EXTENSIONS.some((ext) => name.endsWith(ext));
      const mimeOk = file.type === "" ? extOk : ALLOWED_MIME.has(file.type);
      return !extOk || !mimeOk;
    });
    if (invalidType) {
      setErrorMessage("Formato no permitido.");
      setStatus("error");
      return;
    }
    setUploadedFiles((prev) => [...prev, ...newFiles]);
    setErrorMessage(null);
    setStatus("idle");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.currentTarget.files) {
      validateAndAddFiles(Array.from(e.currentTarget.files));
      e.currentTarget.value = "";
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const onSubmitForm = async (data: ContactFormInputs) => {
    if (data.honeypot !== "") return;

    setStatus("submitting");
    setErrorMessage(null);

    try {
      const submitData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        if (key !== "honeypot") {
          submitData.append(key, value as string);
        }
      });

      uploadedFiles.forEach((file) => {
        submitData.append("files", file);
      });

      const response = await sendEmail(submitData);

      if (response.success) {
        setStatus("success");
        setUploadedFiles([]);
        reset();
      } else {
        throw new Error(response.error || f.errorProcess);
      }
    } catch (error: unknown) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : f.errorFallback);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-6">
      <input
        type="text"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        {...register("honeypot")}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-[#06140d] uppercase tracking-widest ml-1">
            {f.fullName}
          </label>
          <input
            type="text"
            maxLength={30}
            className={`w-full bg-[#0a140f] border rounded-xl p-3.5 text-white placeholder:text-neutral-400 outline-none transition-all text-sm ${
              errors.fullName
                ? "border-red-600 focus:border-red-500"
                : "border-black/30 focus:border-[#22c55e]/70"
            }`}
            placeholder={f.fullNamePlaceholder}
            {...register("fullName", {
              required: f.fullNameRequired,
              maxLength: { value: 30, message: "Máximo 30 caracteres" },
              setValueAs: (v) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, 30) : v),
            })}
          />
          {errors.fullName && (
            <span className="text-xs text-red-600 block ml-1 font-medium">
              {errors.fullName.message}
            </span>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-[#06140d] uppercase tracking-widest ml-1">
            {f.email}
          </label>
          <input
            type="email"
            maxLength={40}
            className={`w-full bg-[#0a140f] border rounded-xl p-3.5 text-white placeholder:text-neutral-400 outline-none transition-all text-sm ${
              errors.email
                ? "border-red-600 focus:border-red-500"
                : "border-black/30 focus:border-[#22c55e]/70"
            }`}
            placeholder={f.emailPlaceholder}
            {...register("email", {
              required: f.emailRequired,
              maxLength: { value: 40, message: "Máximo 40 caracteres" },
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: f.emailInvalid,
              },
              setValueAs: (v) => (typeof v === "string" ? v.trim().slice(0, 40) : v),
            })}
          />
          {errors.email && (
            <span className="text-xs text-red-600 block ml-1 font-medium">
              {errors.email.message}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-[#06140d] uppercase tracking-widest ml-1">
            {f.phone}
          </label>
          <div className="flex gap-2">
            <select
              className="bg-[#0a140f] border border-black/30 rounded-xl px-2 text-xs text-white focus:border-[#22c55e]/70 outline-none cursor-pointer"
              {...register("phoneRegion")}
            >
              <option value="+54 (AR)">AR</option>
              <option value="+34 (ES)">ES</option>
              <option value="+52 (MX)">MX</option>
              <option value="+1 (US)">US</option>
            </select>
            <input
              type="tel"
              inputMode="numeric"
              maxLength={15}
              className={`flex-1 bg-[#0a140f] border rounded-xl p-3.5 text-white placeholder:text-neutral-400 outline-none text-sm ${
                errors.phone
                  ? "border-red-600 focus:border-red-500"
                  : "border-black/30 focus:border-[#22c55e]/70"
              }`}
              placeholder="11 2233 4455"
              {...register("phone", {
                required: f.phoneRequired,
                maxLength: { value: 15, message: "Máximo 15 dígitos" },
                setValueAs: (v) => (typeof v === "string" ? v.replace(/\D/g, "").slice(0, 15) : v),
              })}
            />
          </div>
          {errors.phone && (
            <span className="text-xs text-red-600 block ml-1 font-medium">
              {errors.phone.message}
            </span>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-[#06140d] uppercase tracking-widest ml-1">
            {f.company}
          </label>
          <input
            type="text"
            maxLength={30}
            className="w-full bg-[#0a140f] border border-black/30 rounded-xl p-3.5 text-white placeholder:text-neutral-400 focus:border-[#22c55e]/70 outline-none transition-all text-sm"
            placeholder={f.companyPlaceholder}
            {...register("company", {
              maxLength: { value: 30, message: "Máximo 30 caracteres" },
              setValueAs: (v) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, 30) : v),
            })}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-[#06140d] uppercase tracking-widest ml-1">
            {f.projectType}
          </label>
          <select
            className={`w-full bg-[#0a140f] border rounded-xl p-3.5 text-white focus:border-[#22c55e]/70 outline-none text-sm cursor-pointer ${
              errors.projectType ? "border-red-600" : "border-black/30"
            }`}
            {...register("projectType", { required: f.projectTypeRequired })}
          >
            <option value="">{f.select}</option>
            <option value="landing_express">{f.projectTypes.landing}</option>
            <option value="web_high_end">{f.projectTypes.highEnd}</option>
            <option value="ecommerce">{f.projectTypes.ecommerce}</option>
            <option value="saas">{f.projectTypes.saas}</option>
            <option value="mobile">{f.projectTypes.mobile}</option>
          </select>
          {errors.projectType && (
            <span className="text-xs text-red-600 block ml-1 font-medium">
              {errors.projectType.message}
            </span>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-[#06140d] uppercase tracking-widest ml-1">
            {f.budget}
          </label>
          <select
            className={`w-full bg-[#0a140f] border rounded-xl p-3.5 text-white focus:border-[#22c55e]/70 outline-none text-sm cursor-pointer ${
              errors.estimatedBudget ? "border-red-600" : "border-black/30"
            }`}
            {...register("estimatedBudget", {
              required: f.budgetRequired,
            })}
          >
            <option value="">{f.selectRange}</option>
            <option value="rango_bajo">{f.budgets.low}</option>
            <option value="rango_medio">{f.budgets.mid}</option>
            <option value="rango_alto">{f.budgets.high}</option>
            <option value="rango_premium">{f.budgets.premium}</option>
          </select>
          {errors.estimatedBudget && (
            <span className="text-xs text-red-600 block ml-1 font-medium">
              {errors.estimatedBudget.message}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-[#06140d] uppercase tracking-widest ml-1">
            {f.deadline}
          </label>
          <select
            className={`w-full bg-[#0a140f] border rounded-xl p-3.5 text-white focus:border-[#22c55e]/70 outline-none text-sm cursor-pointer ${
              errors.deliveryDeadline ? "border-red-600" : "border-black/30"
            }`}
            {...register("deliveryDeadline", {
              required: f.deadlineRequired,
            })}
          >
            <option value="">{f.selectDeadline}</option>
            <option value="urgente">{f.deadlines.urgent}</option>
            <option value="mes_aprox">{f.deadlines.month}</option>
            <option value="estandar">{f.deadlines.standard}</option>
            <option value="flexible">{f.deadlines.flexible}</option>
          </select>
          {errors.deliveryDeadline && (
            <span className="text-xs text-red-600 block ml-1 font-medium">
              {errors.deliveryDeadline.message}
            </span>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-[#06140d] uppercase tracking-widest ml-1">
            {f.codeBase}
          </label>
          <select
            className={`w-full bg-[#0a140f] border rounded-xl p-3.5 text-white focus:border-[#22c55e]/70 outline-none text-sm cursor-pointer ${
              errors.hasCodeBase ? "border-red-600" : "border-black/30"
            }`}
            {...register("hasCodeBase", {
              required: f.codeBaseRequired,
            })}
          >
            <option value="">{f.selectState}</option>
            <option value="desde_cero">{f.codeBaseOptions.fromScratch}</option>
            <option value="solo_diseno">{f.codeBaseOptions.design}</option>
            <option value="codigo_existente">
              {f.codeBaseOptions.existing}
            </option>
          </select>
          {errors.hasCodeBase && (
            <span className="text-xs text-red-600 block ml-1 font-medium">
              {errors.hasCodeBase.message}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-[#06140d] uppercase tracking-widest ml-1">
            {f.domain}
          </label>
          <select
            className={`w-full bg-[#0a140f] border rounded-xl p-3.5 text-white focus:border-[#22c55e]/70 outline-none text-sm cursor-pointer ${
              errors.hasDomain ? "border-red-600" : "border-black/30"
            }`}
            {...register("hasDomain", {
              required: f.domainRequired,
            })}
          >
            <option value="">{f.select}</option>
            <option value="si_registrado">{f.domainOptions.registered}</option>
            <option value="no_necesito">{f.domainOptions.needHelp}</option>
          </select>
          {errors.hasDomain && (
            <span className="text-xs text-red-600 block ml-1 font-medium">
              {errors.hasDomain.message}
            </span>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-[#06140d] uppercase tracking-widest ml-1">
            {f.howKnow}
          </label>
          <select
            className={`w-full bg-[#0a140f] border rounded-xl p-3.5 text-white focus:border-[#22c55e]/70 outline-none text-sm cursor-pointer ${
              errors.howDidYouKnowUs ? "border-red-600" : "border-black/30"
            }`}
            {...register("howDidYouKnowUs", {
              required: f.howKnowRequired,
            })}
          >
            <option value="">{f.select}</option>
            <option value="instagram">{f.howKnowOptions.instagram}</option>
            <option value="linkedin">{f.howKnowOptions.linkedin}</option>
            <option value="google">{f.howKnowOptions.google}</option>
            <option value="recomendacion">{f.howKnowOptions.referral}</option>
            <option value="otro">{f.howKnowOptions.other}</option>
          </select>
          {errors.howDidYouKnowUs && (
            <span className="text-xs text-red-600 block ml-1 font-medium">
              {errors.howDidYouKnowUs.message}
            </span>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-[10px] font-semibold text-[#06140d] uppercase tracking-widest ml-1">
          {f.vision}
        </label>
        <textarea
          rows={4}
          maxLength={3500}
          className={`w-full bg-[#0a140f] border rounded-xl p-3.5 text-white placeholder:text-neutral-400 focus:border-[#22c55e]/70 outline-none transition-all text-sm resize-none ${
            errors.projectDescription ? "border-red-600" : "border-black/30"
          }`}
          placeholder={f.visionPlaceholder}
          {...register("projectDescription", {
            required: f.visionRequired,
            minLength: {
              value: 20,
              message: f.visionMin,
            },
            validate: (v) => {
              const words = v.trim().split(/\s+/).filter(Boolean).length;
              return words <= 500 || "Máximo 500 palabras";
            },
            setValueAs: (v) => {
              if (typeof v !== "string") return v;
              const clean = v.replace(/[<>]/g, "").trimStart();
              const words = clean.trim().split(/\s+/).filter(Boolean);
              if (words.length <= 500) return clean.slice(0, 3500);
              // hard cap at 500 words
              let count = 0;
              let end = 0;
              const re = /\S+/g;
              let m;
              while ((m = re.exec(clean)) !== null && count < 500) { count++; end = m.index + m[0].length; }
              return clean.slice(0, end);
            },
          })}
        />
        <div className="flex justify-between items-center text-[9px] text-text-secondary/50 uppercase tracking-tighter px-1">
          <span className="text-red-700 font-medium">
            {errors.projectDescription?.message}
          </span>
          <span>
            {projectDescriptionValue.trim() ? projectDescriptionValue.trim().split(/\s+/).filter(Boolean).length : 0} / 500 palabras
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-semibold text-[#06140d] uppercase tracking-widest ml-1">
          {f.files}
        </label>
        <div
          className="relative border-2 border-dashed border-[#06140d]/35 rounded-2xl p-6 text-center hover:border-[#06140d]/60 hover:bg-[#06140d]/[0.04] transition-all cursor-pointer group"
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
          onDrop={(e) => { e.preventDefault(); e.stopPropagation(); }}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={handleFileChange}
            accept=".pdf,.png,.jpg,.jpeg,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt"
          />
          <FiUploadCloud className="w-6 h-6 text-[#06140d]/70 mx-auto mb-2 group-hover:scale-110 transition-transform" />
          <p className="text-[11px] text-[#06140d] font-semibold">
            {f.dropzone}
          </p>
          <p className="text-[9px] text-[#06140d]/70 mt-1 font-medium">
            {f.dropzoneHint}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 overflow-hidden">
        <AnimatePresence>
          {uploadedFiles.map((file, i) => (
            <motion.div
              key={`${file.name}-${i}`}
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -10 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              layout
              className="flex items-center gap-2 bg-surface-dark border border-black/30 px-3 py-1.5 rounded-xl text-[11px] text-white"
            >
              <span className="truncate max-w-[150px] font-medium">
                {file.name}
              </span>
              <span className="text-[9px] text-text-secondary">
                ({(file.size / 1024 / 1024).toFixed(2)} MB)
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(i);
                }}
                className="text-red-600 hover:text-red-300 transition-colors ml-1 cursor-pointer"
              >
                <FiX className="w-3 h-3" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="space-y-4 pt-2">
        <motion.button
          type="submit"
          disabled={status === "submitting"}
          whileHover={{
            scale: status === "submitting" ? 1 : 1.015,
            filter: "brightness(1.1)",
          }}
          whileTap={{ scale: status === "submitting" ? 1 : 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="w-full bg-[#06140d] text-white font-bold py-4 rounded-xl border border-[#06140d] transition-all flex items-center justify-center gap-3 disabled:opacity-50 cursor-pointer group hover:bg-[#0d2619] hover:border-[#0d2619]"
        >
          {status === "submitting" ? (
            <span className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-4 h-4 border-2 border-dark border-t-transparent rounded-full"
              />
              {f.submitting}
            </span>
          ) : (
            <>
              {f.submit}
              <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </>
          )}
        </motion.button>

        <AnimatePresence mode="wait">
          {status === "success" && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex items-center justify-center gap-2 text-emerald-300 font-bold text-xs bg-white/[0.04] py-3 rounded-xl border border-white/10"
            >
              <FiCheck className="shrink-0 text-sm animate-pulse" />
              {f.success}
            </motion.div>
          )}

          {status === "error" && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex items-center justify-center gap-2 text-red-600 font-bold text-xs bg-red-400/5 py-3 rounded-xl border border-red-400/20"
            >
              <FiAlertCircle className="shrink-0 text-sm" />
              {errorMessage}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
};

export default ProfessionalContactForm;
