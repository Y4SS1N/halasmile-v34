"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  CheckCircle2,
  ShieldCheck,
  Truck,
  MessageCircle,
  Lock,
  Leaf,
  Star,
  ChevronDown,
  Stethoscope,
  FlaskConical,
  Users,
  Clock,
  BadgeCheck,
  Zap,
} from "lucide-react";

const CTA_HREF =
  "https://www.halasmile.com/products/the-v34-color-corrector-serum?utm_source=presell&utm_medium=meta&utm_campaign=v34_gcc";

// ─── Animation Variants ──────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.0, 0.0, 0.2, 1] as [number, number, number, number] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function Section({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  return (
    <motion.section
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
      style={style}
    >
      {children}
    </motion.section>
  );
}

// ─── CTA Button ──────────────────────────────────────────────────────────────

function CTAButton({ children, className = "", inverted = false }: { children: React.ReactNode; className?: string; inverted?: boolean }) {
  return (
    <motion.a
      href={CTA_HREF}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 sm:px-10 py-4 text-base sm:text-lg font-bold cursor-pointer select-none min-h-[52px] ${
        inverted
          ? "bg-white text-purple-800 hover:bg-purple-50"
          : "bg-purple-800 text-white hover:bg-purple-900"
      } ${className}`}
      style={{
        boxShadow: "var(--shadow-cta)",
        fontWeight: 700,
        borderRadius: "12px",
      }}
    >
      {children}
    </motion.a>
  );
}

// ─── Checklist Item ───────────────────────────────────────────────────────────

function CheckItem({ text, color = "purple" }: { text: string; color?: "purple" | "green" }) {
  return (
    <li className="flex items-start gap-3 text-right">
      <span
        className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
        style={{ background: color === "green" ? "#15803D" : "#6B21A8" }}
      >
        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
          <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="text-base leading-relaxed text-dark flex-1">{text}</span>
    </li>
  );
}

// ─── Star Row ─────────────────────────────────────────────────────────────────

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5" dir="ltr">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-current" style={{ color: "#FBBF24" }} />
      ))}
    </div>
  );
}

// ─── FAQ Item ────────────────────────────────────────────────────────────────

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-5 text-right cursor-pointer"
        aria-expanded={open}
      >
        <span className="font-bold text-base text-dark leading-relaxed flex-1">
          <span className="text-purple-700 ml-2">س:</span>
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex-shrink-0 text-purple-700"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.0, 0.0, 0.2, 1] as [number, number, number, number] }}
            className="overflow-hidden"
          >
            <div className="pb-5 rounded-lg px-4 py-3 bg-white text-base leading-relaxed text-gray-700">
              <span className="text-gray-400 ml-2">ج:</span>
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Color Wheel SVG ─────────────────────────────────────────────────────────



// ─── Main Page ────────────────────────────────────────────────────────────────

export default function HalasmilePage() {
  const [qty, setQty] = useState(1);
  const [selectedImg, setSelectedImg] = useState(0);
  const galleryImgs = [
    { src: "/product-hero.jpg", alt: "سيروم هلاسمايل V34 مصحح اللون البنفسجي مع علبته" },
    { src: "/hero2ndimage.jpg", alt: "نتيجة سيروم هلاسمايل V34" },
    { src: "/hero3rdimage.jpg", alt: "تجربة سيروم هلاسمايل V34" },
  ];
  return (
    <div className="overflow-x-hidden" dir="rtl">

      {/* ── 01. Announcement Bar ── */}
      <div
        className="sticky top-0 z-50 overflow-hidden py-2"
        style={{ background: "#6B21A8" }}
      >
        <div className="marquee-track">
          <span className="text-white font-bold text-sm px-8">
            ⚡ اشترِ ٢ واحصل على الثالث مجاناً &nbsp;&nbsp;|&nbsp;&nbsp; توصيل مجاني خلال ٢٤ ساعة ⚡
          </span>
          <span className="text-white font-bold text-sm px-8 sm:hidden">
            ⚡ اشترِ ٢ واحصل على الثالث مجاناً &nbsp;&nbsp;|&nbsp;&nbsp; توصيل مجاني خلال ٢٤ ساعة ⚡
          </span>
        </div>
      </div>

      {/* ── 02. Navigation Bar ── */}
      <nav
        className="sticky top-[36px] z-40 backdrop-blur-md border-b"
        style={{ background: "rgba(59,7,100,0.95)", borderColor: "rgba(107,33,168,0.4)", boxShadow: "0 4px 24px rgba(59,7,100,0.3)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 gap-6">
          {/* Logo */}
          <Image
            src="/Hala_Smile_Logo.avif"
            alt="هلاسمايل"
            width={140}
            height={40}
            className="object-contain flex-shrink-0 w-24 sm:w-32 lg:w-36 h-auto"
            priority
          />

          {/* Nav links — hidden on mobile */}
          <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {[
              { label: "الصفحة الرئيسية", chevron: false },
              { label: "منتجاتنا", chevron: true },
              { label: "اجمع ووفّر", chevron: false },
              { label: "التقييمات والنتائج", chevron: false },
              { label: "معلومات عنا", chevron: true },
            ].map((item) => (
              <a
                key={item.label}
                href="#"
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold text-white/80 hover:text-white hover:bg-white/10 transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                {item.label}
                {item.chevron && <ChevronDown className="w-3.5 h-3.5 opacity-70 flex-shrink-0" />}
              </a>
            ))}
          </div>

          {/* CTA */}
          <motion.a
            href={CTA_HREF}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="rounded-full px-5 py-2.5 text-sm font-bold cursor-pointer flex-shrink-0 min-h-[44px] flex items-center"
            style={{ background: "white", color: "#6B21A8", borderRadius: "9999px" }}
          >
            اطلب الآن
          </motion.a>
        </div>
      </nav>

      {/* ── 03. Hero Section ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative"
        style={{ background: "linear-gradient(to bottom, #FAF5FF, #ffffff)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-12 sm:pt-6 sm:pb-16 lg:pt-8 lg:pb-20">
          <div className="flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-16">

            {/* Image column — main image + thumbnail strip */}
            <div className="w-full lg:w-1/2 flex flex-col gap-3">
              {/* Main display image */}
              <div
                className="relative w-full overflow-hidden"
                style={{ height: "clamp(260px, 72vw, 500px)", borderRadius: "20px", boxShadow: "var(--shadow-lg)" }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedImg}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={galleryImgs[selectedImg].src}
                      alt={galleryImgs[selectedImg].alt}
                      fill
                      priority
                      className="object-cover object-center"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 580px"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Floating badge top-right */}
                <div
                  className="absolute top-4 right-4 bg-white px-4 py-2 text-sm font-bold z-10"
                  style={{ boxShadow: "var(--shadow-md)", color: "#6B21A8", borderRadius: "12px" }}
                >
                  نتائج فورية ✦
                </div>

                {/* Floating badge bottom-left */}
                <div
                  className="absolute bottom-4 left-4 bg-white px-4 py-2 text-sm font-bold flex items-center gap-2 z-10"
                  style={{ boxShadow: "var(--shadow-md)", borderRadius: "12px" }}
                >
                  <span style={{ color: "#111827" }}>٥٦٩ تقييم</span>
                  <Stars count={5} />
                </div>
              </div>

              {/* Thumbnail strip */}
              <div className="flex gap-2.5">
                {galleryImgs.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImg(i)}
                    className="relative flex-1 overflow-hidden cursor-pointer transition-opacity duration-200"
                    style={{
                      height: "72px",
                      borderRadius: "10px",
                      outline: selectedImg === i ? "2.5px solid #6B21A8" : "2.5px solid transparent",
                      outlineOffset: "2px",
                      opacity: selectedImg === i ? 1 : 0.6,
                    }}
                    aria-label={img.alt}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover object-center"
                      sizes="140px"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Text column (right on desktop) */}
            <div className="w-full lg:w-1/2 flex flex-col gap-4 sm:gap-6 text-right">
              {/* Eyebrow badge — inline in RTL flows naturally to the right */}
              <div>
                <span
                  className="rounded-full px-4 py-1.5 text-sm font-bold"
                  style={{
                    background: "#F3E8FF",
                    color: "#6B21A8",
                    borderRadius: "9999px",
                  }}
                >
                  ليس تبييضاً. هذا علم الألوان.
                </span>
              </div>

              {/* Headline */}
              <h1
                className="font-black leading-tight"
                style={{ color: "#111827", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 900, lineHeight: 1.2 }}
              >
                أسنانك ليست صفراء لأنك لا تنظفها.
              </h1>

              {/* Subhead */}
              <p
                className="leading-relaxed"
                style={{ color: "#6B7280", fontSize: "clamp(16px, 4vw, 20px)", lineHeight: 1.7 }}
              >
                هناك سبب آخر. وله حل أبسط مما تتوقع.
              </p>

              {/* Feature items — icon first in JSX = rightmost in RTL, justify-start = right in RTL flex-row */}
              <div className="flex flex-col gap-4">
                {[
                  { icon: <Zap className="w-4 h-4 text-white" />, label: "تقنية تبييض الأسنان الفورية" },
                  { icon: <ShieldCheck className="w-4 h-4 text-white" />, label: "تركيبة لا تسبب الحساسية" },
                  { icon: <Stethoscope className="w-4 h-4 text-white" />, label: "معتمد من أطباء الأسنان ومثبت سريرياً" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 justify-start">
                    <span
                      className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center"
                      style={{ background: "linear-gradient(135deg, #A855F7, #6B21A8)" }}
                    >
                      {item.icon}
                    </span>
                    <span className="text-base font-semibold" style={{ color: "#111827" }}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Price block — justify-start = right side in RTL flex-row */}
              <div className="flex flex-wrap items-center gap-3 justify-start">
                <span
                  className="rounded-full px-3 py-1 text-sm font-bold text-white"
                  style={{ background: "#B91C1C", borderRadius: "9999px" }}
                >
                  خصم ٣٠٪
                </span>
                <span
                  className="font-black"
                  style={{ color: "#6B21A8", fontSize: "clamp(1.5rem, 4vw, 1.9rem)", fontWeight: 900 }}
                >
                  KD 13.300
                </span>
                <span className="text-lg line-through" style={{ color: "#9CA3AF" }}>
                  KD 19.000
                </span>
              </div>

              {/* Delivery line */}
              <p className="text-sm font-semibold -mt-3" style={{ color: "#6B7280" }}>
                توصيل خلال ٢٤ ساعة فقط
              </p>

              {/* Offer box */}
              <div
                className="rounded-xl p-5"
                style={{ background: "#F3F4F6", borderRadius: "12px" }}
              >
                {/* Clock icon first = rightmost in RTL */}
                <p className="font-bold text-sm mb-2 flex items-center gap-2 justify-start" style={{ color: "#111827" }}>
                  <Clock className="w-4 h-4 flex-shrink-0" style={{ color: "#6B21A8" }} />
                  عرض لفترة محدودة
                </p>
                <p className="font-black text-base mb-3" style={{ color: "#111827" }}>
                  اشتري اثنين و<span style={{ color: "#6B21A8" }}>احصل على الثالث مجاناً!</span>
                </p>
                <p className="text-sm mb-1" style={{ color: "#374151" }}>بكل سهولة</p>
                <ul className="text-sm space-y-1" style={{ color: "#374151" }}>
                  <li>• أضف ثلاثة منتجات إلى سلة التسوق</li>
                  <li>• سيتم خصم سعر المنتج الثالث تلقائياً</li>
                </ul>
              </div>

              {/* Quantity selector */}
              <div className="flex flex-col gap-2 items-start self-start">
                <span className="text-sm font-bold" style={{ color: "#111827" }}>كمية</span>
                <div
                  className="flex items-center overflow-hidden border border-gray-200"
                  style={{ borderRadius: "12px" }}
                >
                  {/* RTL order: + first = rightmost, − last = leftmost */}
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="w-12 h-12 flex items-center justify-center text-xl font-bold cursor-pointer hover:bg-gray-50 transition-colors duration-150"
                    style={{ color: "#374151" }}
                    aria-label="زيادة الكمية"
                  >
                    +
                  </button>
                  <span
                    className="w-14 h-12 flex items-center justify-center font-bold text-base border-x border-gray-200"
                    style={{ color: "#111827" }}
                  >
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-12 h-12 flex items-center justify-center text-xl font-bold cursor-pointer hover:bg-gray-50 transition-colors duration-150"
                    style={{ color: "#374151" }}
                    aria-label="تقليل الكمية"
                  >
                    −
                  </button>
                </div>
              </div>

              {/* CTA — full-width on mobile */}
              <div>
                <CTAButton className="w-full sm:w-auto">
                  احصل على السيروم الآن ←
                </CTAButton>
              </div>

              {/* Trust row — justify-start = right side in RTL flex-row */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm justify-start" style={{ color: "#6B7280" }}>
                <span className="flex items-center gap-1">
                  <Stars count={5} />
                  <span>+٥٦٩ تقييم</span>
                </span>
                <span className="text-gray-300">|</span>
                <span className="flex items-center gap-1">
                  <BadgeCheck className="w-4 h-4" style={{ color: "#6B21A8" }} />
                  معتمد طبياً
                </span>
                <span className="text-gray-300">|</span>
                <span>حلال ١٠٠٪</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── 04. Pain / Agitation Section ── */}
      <Section className="bg-white py-12 lg:py-24">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2
            className="font-black mb-8 text-center"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.25rem)", fontWeight: 900, color: "#111827", lineHeight: 1.3 }}
          >
            هل تعرف هذا الموقف؟
          </h2>

          <p className="text-lg leading-relaxed mb-5" style={{ color: "#374151", lineHeight: 1.8 }}>
            تقف أمام المرآة قبل مناسبة. تبتسم. تنظر إلى أسنانك. وتتمنى لو لم تفعل.
          </p>

          <p className="text-lg leading-relaxed mb-6" style={{ color: "#374151", lineHeight: 1.8 }}>
            رغم أنك تغسل أسنانك بانتظام. رغم المعجون والغسول. اللون لا يتغير.
          </p>

          {/* Gold highlight box */}
          <div
            className="rounded-2xl p-6 mb-6 border-r-4"
            style={{
              background: "#FFFBEB",
              borderColor: "#92400E",
              borderRadius: "16px",
            }}
          >
            <p className="font-bold text-base leading-relaxed" style={{ color: "#92400E", lineHeight: 1.8 }}>
              والأصعب من ذلك: أنك بدأت تبتسم بطريقة مختلفة، تحاول أن تخفي أسنانك.
            </p>
          </div>

          <p className="text-lg leading-relaxed" style={{ color: "#374151", lineHeight: 1.8 }}>
            هذا الشعور لا يجب أن تتعايش معه. والحل لا يتطلب زيارة طبيب الأسنان.
          </p>
        </div>
      </Section>

      {/* ── 05. Mechanism / Epiphany Section ── */}
      <Section
        className="py-12 lg:py-24"
        style={{ background: "#FAF5FF" } as React.CSSProperties}
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2
            className="font-black mb-6 text-center"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.25rem)", fontWeight: 900, color: "#111827", lineHeight: 1.3 }}
          >
            لماذا لا تكفي فرشاة الأسنان وحدها؟
          </h2>

          <p className="text-lg leading-relaxed mb-4" style={{ color: "#374151", lineHeight: 1.8 }}>
            المشكلة ليست في نظافة أسنانك. المشكلة في طبيعة الأصباغ التي تتراكم بمرور الوقت.
          </p>

          <p className="text-lg leading-relaxed mb-8" style={{ color: "#374151", lineHeight: 1.8 }}>
            القهوة والشاي والتبغ وعوامل التقدم في السن تترك بقعاً صفراء لا تستطيع فرشاة الأسنان وحدها إزالتها. لأن المشكلة ليست قذارة، بل لون.
          </p>

          <h3
            className="font-black mb-4 text-center"
            style={{ fontSize: "1.35rem", fontWeight: 700, color: "#111827" }}
          >
            وهنا يأتي دور علم الألوان.
          </h3>

          <p className="text-lg leading-relaxed mb-3" style={{ color: "#374151", lineHeight: 1.8 }}>
            على عجلة الألوان، اللون البنفسجي واللون الأصفر يقعان في طرفين متقابلين تماماً.
          </p>

          <p className="text-lg leading-relaxed mb-2" style={{ color: "#374151", lineHeight: 1.8 }}>
            عندما يلتقيان، يُلغي كل منهما الآخر. هذا ليس سحراً، بل قانون ثابت في علم الألوان يستخدمه المصممون وخبراء الشعر منذ عقود.
          </p>


          {/* Highlight card */}
          <div
            className="rounded-2xl p-6 mb-8 text-center"
            style={{ background: "#F3E8FF", borderRadius: "16px" }}
          >
            <p
              className="font-bold leading-relaxed"
              style={{ color: "#6B21A8", fontSize: "20px", fontWeight: 700, lineHeight: 1.6 }}
            >
              البنفسجي يُلغي الأصفر. فوراً. هذا هو المبدأ الذي يقوم عليه سيروم V34.
            </p>
          </div>

          <p className="text-lg leading-relaxed" style={{ color: "#374151", lineHeight: 1.8 }}>
            ليس تبييضاً كيميائياً. لا بيروكسيد. لا مواد قاسية. مجرد تطبيق ذكي لعلم الألوان في تركيبة آمنة للاستخدام اليومي.
          </p>
        </div>
      </Section>

      {/* ── 06. Product Intro Section ── */}
      <Section className="bg-white py-12 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

            {/* Image */}
            <div className="w-full lg:w-1/2 flex justify-center order-2 lg:order-1">
              <div
                className="relative w-full h-72 sm:w-80 sm:h-[400px] overflow-hidden"
                style={{ borderRadius: "24px", boxShadow: "var(--shadow-md)" }}
              >
                <Image
                  src="/product-inuse.jpg"
                  alt="استخدام سيروم هلاسمايل V34 مع فرشاة الأسنان"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 288px, 320px"
                />
              </div>
            </div>

            {/* Features */}
            <div className="w-full lg:w-1/2 text-right order-1 lg:order-2 flex flex-col gap-5">
              <span
                className="text-sm font-bold uppercase tracking-widest"
                style={{ color: "#A855F7" }}
              >
                سيروم V34 من هلاسمايل
              </span>

              <h2
                className="font-black leading-tight"
                style={{ fontSize: "clamp(1.6rem, 3.5vw, 1.9rem)", fontWeight: 800, color: "#111827", lineHeight: 1.3 }}
              >
                ليس معجوناً. ليست شرائط. ليس جهازاً.
              </h2>

              <p className="text-base leading-relaxed" style={{ color: "#374151", lineHeight: 1.8 }}>
                ثلاث ضغطات من السيروم على فرشاة أسنانك، دقيقتان من التنظيف الخفيف، والفرق يظهر أمامك مباشرةً.
              </p>

              <ul className="flex flex-col gap-3">
                <CheckItem text="نتيجة مرئية من أول استخدام" />
                <CheckItem text="تركيبة خالية من البيروكسيد — آمنة للاستخدام اليومي" />
                <CheckItem text="معتمد من أطباء الأسنان ومثبت سريرياً" />
                <CheckItem text="١٠٠٪ حلال ونباتي" />
                <CheckItem text="لا يُسبب حساسية الأسنان" />
                <CheckItem text="آمن على الحشوات والتيجان والأعمال السنية الأخرى" />
                <CheckItem text="أكثر من ٥٦٩ تقييم من مستخدمين في الكويت وقطر والإمارات وعُمان" />
              </ul>

              <div>
                <CTAButton>
                  احصل على السيروم الآن ←
                </CTAButton>
              </div>

              <p className="text-sm" style={{ color: "#6B7280" }}>
                ١٣.٣٠٠ د.ك &nbsp;|&nbsp; توصيل خلال ٢٤ ساعة &nbsp;|&nbsp; ضمان استعادة الأموال &nbsp;|&nbsp; حلال ١٠٠٪
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* ── 07. How To Use Section ── */}
      <Section
        className="py-12 lg:py-24"
        style={{ background: "#F9FAFB" } as React.CSSProperties}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2
            className="font-black mb-12 text-center"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.25rem)", fontWeight: 900, color: "#111827" }}
          >
            طريقة الاستخدام
          </h2>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                num: "١",
                icon: <FlaskConical className="w-7 h-7" style={{ color: "#6B21A8" }} />,
                title: "اضغط",
                body: "ثلاث ضغطات من السيروم على فرشاة أسنان ذات شعيرات ناعمة",
              },
              {
                num: "٢",
                icon: <Stethoscope className="w-7 h-7" style={{ color: "#6B21A8" }} />,
                title: "افرك",
                body: "افرك أسنانك بلطف لمدة دقيقتين",
              },
              {
                num: "٣",
                icon: <ShieldCheck className="w-7 h-7" style={{ color: "#6B21A8" }} />,
                title: "اشطف",
                body: "اشطف فمك بالماء وشاهد الفرق",
              },
            ].map((step) => (
              <motion.div
                key={step.num}
                variants={fadeUp}
                className="relative rounded-2xl p-6 text-right bg-white"
                style={{ boxShadow: "var(--shadow-sm)", borderRadius: "16px" }}
              >
                <span
                  className="absolute top-4 left-4 font-black select-none"
                  style={{ fontSize: "4rem", color: "#F3E8FF", fontWeight: 900, lineHeight: 1 }}
                >
                  {step.num}
                </span>
                <div className="relative z-10 flex flex-col gap-3">
                  {step.icon}
                  <h3 className="font-bold text-lg" style={{ color: "#111827" }}>{step.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#6B7280", lineHeight: 1.7 }}>{step.body}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <p className="text-center mt-8 text-sm" style={{ color: "#6B7280" }}>
            يمكن استخدامه يومياً، قبل مناسبة مهمة، أو بعد جلسة تبييض لتعزيز النتيجة.
          </p>
        </div>
      </Section>

      {/* ── 08. Testimonials Section ── */}
      <Section className="bg-white py-12 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2
            className="font-black mb-3 text-center"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.25rem)", fontWeight: 900, color: "#111827" }}
          >
            ماذا قال من جرّبه؟
          </h2>
          <p className="text-center mb-10 text-base" style={{ color: "#6B7280" }}>
            من أكثر من ٥٦٩ تقييم موثّق.
          </p>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {[
              { name: "ماجد م.", city: "الكويت", img: "/testimonial-ahmed.jpg", text: "فرق واضح من أول مرة. كنت متشككاً في البداية لكن النتيجة ظهرت بسرعة. أنصح به." },
              { name: "ريم ي.", city: "الكويت", img: "/testimonial-jana.jpg", text: "أسناني صارت أفتح بشكل ملحوظ بعد أسبوع من الاستخدام. سهل في الاستخدام ولا يُسبب أي ألم." },
              { name: "سيف ر.", city: "قطر", img: "/testimonial-saoud.jpg", text: "جربت منتجات مشابهة من قبل ولم أرَ فرقاً. هذا المنتج أعطاني نتيجة مختلفة. النتيجة واضحة وسريعة." },
              { name: "موزة م.", city: "الإمارات", img: "/testimonial-nour.jpg", text: "سهل الاستخدام، لا توجد رائحة سيئة، ولا حساسية. النتيجة تظهر تدريجياً وبشكل طبيعي." },
              { name: "ناصر ع.", city: "السعودية", img: null, text: "فرق واضح قبل وبعد. السعر معقول مقارنة بتكلفة طبيب الأسنان، والنتيجة مقبولة جداً." },
            ].map((t) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                className="overflow-hidden flex flex-col text-right"
                style={{ background: "#FAF5FF", borderRadius: "16px", boxShadow: "var(--shadow-sm)" }}
              >
                {t.img && (
                  <div className="relative w-full aspect-[4/3] overflow-hidden">
                    <Image
                      src={t.img}
                      alt={`تقييم ${t.name}`}
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                )}
                <div className="p-6 flex flex-col gap-3">
                  <div className="self-start">
                    <Stars />
                  </div>
                  <p
                    className="text-base leading-relaxed italic flex-1"
                    style={{ color: "#374151", lineHeight: 1.8 }}
                  >
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <p className="font-bold text-sm" style={{ color: "#6B21A8" }}>
                    {t.name} &nbsp;|&nbsp; {t.city}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ── 09. Trust / Credibility Section ── */}
      <Section
        className="py-12 lg:py-24"
        style={{ background: "#3B0764" } as React.CSSProperties}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2
            className="font-black mb-3 text-center text-white"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2rem)", fontWeight: 900, lineHeight: 1.3 }}
          >
            لماذا يثق به آلاف المستخدمين؟
          </h2>
          <p
            className="text-center mb-8 text-lg"
            style={{ color: "#D8B4FE" }}
          >
            نتائج مثبتة. تركيبة آمنة. ثقة حقيقية.
          </p>

          {/* Product lineup image */}
          <div
            className="relative w-full max-w-2xl mx-auto mb-12 h-48 sm:h-64 overflow-hidden"
            style={{ borderRadius: "16px", boxShadow: "0 4px 24px rgba(0,0,0,0.3)" }}
          >
            <Image
              src="/dentist_approved_compiled.webp"
              alt="معتمد من أطباء الأسنان"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 672px"
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(59,7,100,0.6) 0%, transparent 60%)" }}
            />
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              { icon: <Stethoscope className="w-7 h-7" />, title: "معتمد من أطباء الأسنان", sub: "موصى به من متخصصين طبيين" },
              { icon: <FlaskConical className="w-7 h-7" />, title: "خالٍ تماماً من البيروكسيد", sub: "لا حساسية ولا أضرار للمينا" },
              { icon: <Leaf className="w-7 h-7" />, title: "١٠٠٪ حلال ونباتي", sub: "مكونات نباتية معتمدة، خالية من الكحول" },
              { icon: <ShieldCheck className="w-7 h-7" />, title: "آمن على الحشوات والتيجان", sub: "لا يغير لون الأعمال السنية" },
              { icon: <Users className="w-7 h-7" />, title: "+٥٦٩ تقييم بمعدل ٤.٩ من ٥", sub: "مستخدمون حقيقيون من دول الخليج" },
              { icon: <MessageCircle className="w-7 h-7" />, title: "دعم عملاء ٢٤/٧ بالعربية", sub: "فريق دعم متخصص على مدار الساعة" },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="flex items-start gap-4 text-right p-4 rounded-xl"
                style={{ background: "rgba(255,255,255,0.05)", borderRadius: "12px" }}
              >
                <span className="text-white mt-0.5 flex-shrink-0">{item.icon}</span>
                <div>
                  <p className="font-bold text-base text-white leading-tight mb-1">{item.title}</p>
                  <p className="text-sm" style={{ color: "#D8B4FE" }}>{item.sub}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ── 10. FAQ Section ── */}
      <Section
        className="py-12 lg:py-24"
        style={{ background: "#F9FAFB" } as React.CSSProperties}
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2
            className="font-black mb-10 text-center"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.25rem)", fontWeight: 900, color: "#111827" }}
          >
            أسئلة شائعة
          </h2>

          <div className="rounded-2xl bg-white overflow-hidden" style={{ boxShadow: "var(--shadow-sm)", borderRadius: "16px" }}>
            <div className="px-6">
              <FAQItem
                q="هل تظهر النتيجة فعلاً من أول استخدام؟"
                a="نعم، لأن المبدأ بصري وليس كيميائياً. البنفسجي يُلغي الأصفر فور ملامسته للسن. الفرق يظهر في المرآة مباشرةً بعد الاستخدام الأول، وإن كان الحجم يتفاوت من شخص إلى آخر بحسب درجة التصبغ."
              />
              <FAQItem
                q="هل هو آمن للاستخدام اليومي؟"
                a="نعم. التركيبة خالية من البيروكسيد، لا تُسبب حساسية، ولا تُلحق ضرراً بالمينا. تم اعتماده من أطباء الأسنان للاستخدام اليومي المنتظم."
              />
              <FAQItem
                q="هل هو حلال؟"
                a="نعم. جميع مكونات هلاسمايل V34 نباتية المصدر، خالية من الكحول والمواد الحيوانية المحظورة، ومعتمدة حلالاً."
              />
              <FAQItem
                q="ما الفرق بينه وبين طبيب الأسنان؟"
                a="طبيب الأسنان يُجري تبييضاً كيميائياً بالبيروكسيد قد يستغرق جلسات متعددة بتكلفة مرتفعة وقد يُسبب حساسية. V34 لا يُبيّض كيميائياً، بل يُصحح اللون بصرياً بطريقة آمنة وفورية في المنزل."
              />
              <FAQItem
                q="هل يؤثر على الحشوات والتيجان؟"
                a="لا يُغير لون الحشوات أو التيجان لأنه لا يعمل كيميائياً. هو آمن عليها، وإن كنت في شك، يُنصح باستشارة طبيبك أولاً."
              />
            </div>
          </div>
        </div>
      </Section>

      {/* ── 11. Offer Stack Section ── */}
      <Section className="bg-white py-12 lg:py-24">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2
            className="font-black mb-8"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2rem)", fontWeight: 900, color: "#111827" }}
          >
            ماذا تحصل عليه؟
          </h2>

          <ul className="flex flex-col gap-3 text-right mb-10">
            <CheckItem color="green" text="سيروم V34 مصحح اللون البنفسجي" />
            <CheckItem color="green" text="خصم ٣٠٪ على السعر الأصلي" />
            <CheckItem color="green" text="اشترِ ٢ واحصل على الثالث مجاناً — يُطبَّق الخصم تلقائياً" />
            <CheckItem color="green" text="توصيل مجاني وسريع خلال ٢٤ ساعة" />
            <CheckItem color="green" text="ضمان استعادة الأموال كاملاً إن لم تكن راضياً" />
            <CheckItem color="green" text="دعم العملاء ٢٤ ساعة باللغة العربية" />
          </ul>

          {/* Price block */}
          <div
            className="rounded-2xl p-8 mb-8 relative"
            style={{ background: "#FFFBEB", borderRadius: "16px" }}
          >
            <span
              className="absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-bold text-white"
              style={{ background: "#B91C1C", borderRadius: "9999px" }}
            >
              وفّر ٣٠٪
            </span>
            <p className="text-lg line-through mb-1" style={{ color: "#9CA3AF" }}>
              ١٩.٠٠٠ د.ك
            </p>
            <p
              className="font-black mb-0"
              style={{ fontSize: "clamp(2rem, 6vw, 2.5rem)", fontWeight: 900, color: "#92400E", lineHeight: 1.1 }}
            >
              ١٣.٣٠٠ د.ك فقط
            </p>
          </div>

          <CTAButton className="w-full max-w-full justify-center">
            احصل على السيروم الآن ←
          </CTAButton>

          {/* Trust icons row */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-6 text-sm" style={{ color: "#6B7280" }}>
            <span className="flex items-center gap-1">
              <Lock className="w-4 h-4" style={{ color: "#6B21A8" }} />
              ضمان
            </span>
            <span className="flex items-center gap-1">
              <Truck className="w-4 h-4" style={{ color: "#6B21A8" }} />
              توصيل ٢٤ ساعة
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="w-4 h-4" style={{ color: "#6B21A8" }} />
              دعم عربي
            </span>
          </div>
        </div>
      </Section>

      {/* ── 12. Urgency Bar ── */}
      <Section
        className="py-8"
        style={{ background: "#FFFBEB", border: "1px solid #FDE68A" } as React.CSSProperties}
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <p className="font-bold text-base mb-2" style={{ color: "#B91C1C" }}>
            هذا العرض لفترة محدودة. الكمية المتاحة بهذا السعر غير مضمونة.
          </p>
          <p className="text-base" style={{ color: "#374151" }}>
            كل يوم تأخره هو يوم آخر تبتسم فيه بشكل مختلف.
          </p>
        </div>
      </Section>

      {/* ── 13. Final CTA Section ── */}
      <Section
        className="py-16 lg:py-24"
        style={{ background: "linear-gradient(135deg, #6B21A8 0%, #3B0764 100%)" } as React.CSSProperties}
      >
        <div className="max-w-xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-6">
          <h2
            className="font-black text-white"
            style={{ fontSize: "clamp(1.75rem, 5vw, 2.25rem)", fontWeight: 900, lineHeight: 1.2 }}
          >
            ابتسامة أكثر وضوحاً. من استخدامك الأول.
          </h2>
          <p
            className="text-xl"
            style={{ color: "#E9D5FF", fontSize: "20px", lineHeight: 1.7 }}
          >
            في المنزل. بدون موعد. بدون ألم. في دقيقتين.
          </p>

          <CTAButton inverted className="w-full max-w-sm justify-center">
            اطلب سيروم V34 الآن ←
          </CTAButton>

          <p className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
            ١٣.٣٠٠ د.ك &nbsp;|&nbsp; توصيل ٢٤ ساعة &nbsp;|&nbsp; ضمان الاسترجاع &nbsp;|&nbsp; حلال ١٠٠٪
          </p>
        </div>
      </Section>

      {/* ── 14. Footer Trust Bar ── */}
      <footer
        className="py-10"
        style={{ background: "#3B0764" }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          {/* Trust icons row */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 mb-6">
            {[
              { icon: <Stethoscope className="w-4 h-4" />, label: "معتمد طبياً" },
              { icon: <CheckCircle2 className="w-4 h-4" />, label: "حلال ١٠٠٪" },
              { icon: <Leaf className="w-4 h-4" />, label: "نباتي" },
              { icon: <Clock className="w-4 h-4" />, label: "توصيل ٢٤ ساعة" },
              { icon: <MessageCircle className="w-4 h-4" />, label: "دعم ٢٤/٧" },
              { icon: <Lock className="w-4 h-4" />, label: "ضمان الاسترجاع" },
            ].map((item) => (
              <span key={item.label} className="flex items-center gap-2 text-sm text-white">
                <span className="text-white">{item.icon}</span>
                {item.label}
              </span>
            ))}
          </div>

          <p className="text-center text-sm mb-2" style={{ color: "#C4B5FD" }}>
            هلاسمايل™ &nbsp;·&nbsp; الكويت &nbsp;·&nbsp; قطر &nbsp;·&nbsp; عُمان
          </p>
          <p className="text-center text-xs" style={{ color: "#7C3AED" }}>
            © 2025 هلاسمايل
          </p>
        </div>
      </footer>

    </div>
  );
}
