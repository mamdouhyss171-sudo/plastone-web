"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

export const FAQ_ITEMS = {
  en: [
    {
      q: "How is PLASTONE installed? Does it require wet cement mortar?",
      a: "No wet mortar is required. Like high-grade architectural interlock, PLASTONE units are dry-laid over a properly compacted sub-base and leveled bedding sand layer, then joint-locked with fine dry sand. Individual tiles can be lifted and reset cleanly whenever underground utilities need servicing.",
    },
    {
      q: "Can cars, SUVs, and heavy delivery vehicles drive over PLASTONE?",
      a: "Yes — select the 60 mm heavy-duty grade for vehicular driveways, parking bays, and commercial plazas (up to 12 t/m² target load class). Our Iteration 3 prototype (70% plastic, 15% crushed ceramic, 15% sand) recorded 510.2 kN peak force on an ADR Touch SOLO compression machine (verify final kN-to-MPa conversion with accredited batch certificate prior to tendering).",
    },
    {
      q: "Does recycled-plastic paving soften, fade, or overheat in Egyptian summers?",
      a: "Polymer-mineral composites blended with 15% crushed ceramic and 15% sand conduct heat slower than dense dark basalt and eliminate chalky concrete dusting. Inorganic pigments are compounded through the full body of the tile with UV stabilization (formal 2,000-hour UV testing is scheduled in our certification roadmap).",
    },
    {
      q: "How do oil, coffee, chlorine, or irrigation water affect the surface?",
      a: "The hydrophobic polymer matrix plus low-porosity crushed ceramic minimizes capillary uptake (target < 0.2% vs. ~7.5% for porous cement). Everyday spills such as coffee, barbecue grease, garden soil, or chlorinated pool water rinse away easily with a standard garden hose without leaving white salt efflorescence.",
    },
    {
      q: "How do I evaluate the tile before ordering for a villa or development?",
      a: "Request a physical PLASTONE Sample Box using the form below or message us directly on WhatsApp. Boxes include real marbled hexagonal and terrazzo puzzle cuts along with 40 mm vs. 60 mm thickness profiles and our preliminary technical datasheet.",
    },
  ],
  ar: [
    {
      q: "إزاي بيتركّب بلاط PLASTONE؟ وهل محتاج مونة أسمنتية؟",
      a: "لا يحتاج مونة أسمنتية. يتركّب بنفس طريقة الإنترلوك الجاف على تربة مدموكة جيدًا وطبقة رمل تسوية، مع ملء الفواصل برمل ناعم جاف. والميزة إنك تقدر تفك أي بلاطة وترجّعها بسهولة عند صيانة المرافق أو التمديدات تحت الأرض.",
    },
    {
      q: "هل يتحمّل مرور السيارات الثقيلة والجراجات؟",
      a: "نعم — لمداخل السيارات والجراجات والمشاريع التجارية بنوفّر فئة 60 مم (قدرة تحمّل مستهدفة حتى 12 طن/م²). النموذج الثالث (70% بلاستيك، 15% سيراميك مطحون، 15% رمل) سجّل 510.2 kN على جهاز الضغط ADR Touch SOLO (مع مراجعة التحويل النهائي بمساحة العينة عند الاعتماد التجاري).",
    },
    {
      q: "هل بيسيح أو يبهت أو يسخن بزيادة في شمس الصيف المصرية؟",
      a: "الخلطة المدعّمة بـ 15% سيراميك مطحون و15% رمل بتنقل الحرارة أبطأ من البازلت الداكن وتمنح ثباتًا هيكليًا عاليًا، والأصباغ مدمجة داخل كامل جسم البلاطة مع مثبتات UV (ومُدرَج اختبار 2,000 ساعة UV ضمن خطة الاعتماد المعملي التالية).",
    },
    {
      q: "إزاي بيتعامل مع المياه والكلور وبقع القهوة والزيوت؟",
      a: "البنية الكارهة للماء مع السيراميك قليل المسامية تمنع تشرب السوائل (مستهدف أقل من 0.2% مقابل ~7.5% في الأسمنت المسامي). بقع القهوة، زيوت الشواء، مياه المسابح أو الري بتتغسل بسهولة بخرطوم مياه بدون تمليح أبيض أو طحالب.",
    },
    {
      q: "إزاي أعاين الخامة على الطبيعة قبل ما أطلب الكمية الكاملة؟",
      a: "اطلب صندوق العينات الفعلي من النموذج أسفل الصفحة أو راسلنا مباشرة على واتساب — هيوصلك فيه عينات حقيقية من البلاط السداسي والبازل المتشابك ومقارنة بين سُمك 40 مم و60 مم مع النشرة الفنية الأولية.",
    },
  ],
} as const;

export function FaqSection() {
  const { locale } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const items = FAQ_ITEMS[locale];
  const isAr = locale === "ar";

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-b border-border bg-bg py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="font-tech mb-12 flex items-center justify-between border-b border-border pb-4 text-[11px] uppercase tracking-[0.16em] text-muted">
          <span>
            <strong className="text-terracotta">06B</strong> /{" "}
            {isAr ? "الأسئلة الفنية الشائعة" : "TECHNICAL FAQ"}
          </span>
          <span>B2B &amp; B2C</span>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="text-start lg:col-span-4">
            <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {isAr
                ? "إجابات واضحة قبل اعتماد القرار."
                : "Clear answers before you specify."}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {isAr
                ? "كل ما يسأل عنه المهندسون والمطورون وأصحاب الفلل حول التركيب والتحمّل والحرارة والصيانة."
                : "What engineers, developers, and villa owners ask most about installation, load rating, heat, and care."}
            </p>
          </div>

          <div className="border-t border-border lg:col-span-8">
            {items.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className="border-b border-border">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-start transition-colors hover:text-terracotta"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className="font-tech shrink-0 text-[11px] text-terracotta"
                        dir="ltr"
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-base font-medium text-ink transition-colors group-hover:text-terracotta sm:text-lg">
                        {item.q}
                      </span>
                    </div>
                    <Plus
                      className={`h-5 w-5 shrink-0 text-muted transition-transform duration-300 ${
                        isOpen ? "rotate-45 text-terracotta" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 ps-8 text-start text-sm leading-relaxed text-muted sm:max-w-2xl sm:text-[15px]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
