import { useMemo, useState, type FormEvent } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react';
import {
  ADVISORY_BOARD,
  ASSOCIATION_IMAGES,
  CORE_PILLARS,
  IMPACT_METRICS,
  MEMBERSHIP_TIERS,
  PUBLICATIONS,
  RESEARCH_CATEGORIES,
  TESTIMONIALS,
  UPCOMING_EVENTS,
  type ForumEvent,
  type MembershipTier,
  type ResearchCategory,
  type ResearchPublication,
} from './data/associationData';
import { Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import {
  CharterModal,
  EventRegistrationModal,
  MembershipModal,
  PublicationReaderModal,
} from './components/Modals';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ResearchCategory>('الكل');
  const [membershipModalTier, setMembershipModalTier] =
    useState<MembershipTier['id'] | null>(null);
  const [activePublication, setActivePublication] =
    useState<ResearchPublication | null>(null);
  const [activeEvent, setActiveEvent] = useState<ForumEvent | null>(null);
  const [bookedEventIds, setBookedEventIds] = useState<Record<string, boolean>>({});
  const [expandedMemberId, setExpandedMemberId] = useState<string | null>(
    ADVISORY_BOARD[0].id
  );
  const [charterOpen, setCharterOpen] = useState(false);

  // Direct Institutional Inquiry Form State
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryTopic, setInquiryTopic] = useState('العضوية المؤسسية والشراكات');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquiryError, setInquiryError] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const filteredPublications = useMemo(() => {
    if (selectedCategory === 'الكل') return PUBLICATIONS;
    return PUBLICATIONS.filter((pub) => pub.category === selectedCategory);
  }, [selectedCategory]);

  const leadPublication = filteredPublications[0];
  const secondaryPublications = filteredPublications.slice(1);

  const handleEventBooked = (eventId: string) => {
    setBookedEventIds((prev) => ({ ...prev, [eventId]: true }));
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryEmail.trim() || !inquiryMessage.trim()) {
      setInquiryError('يرجى تعبئة الاسم والبريد الإلكتروني وموضوع الاستفسار.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(inquiryEmail.trim())) {
      setInquiryError('يرجى إدخال بريد إلكتروني صحيح.');
      return;
    }
    setInquiryError('');
    setInquirySent(true);
  };

  const resetInquiry = () => {
    setInquiryName('');
    setInquiryEmail('');
    setInquiryMessage('');
    setInquirySent(false);
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF9F6] text-[#111827]">
      <Navbar onOpenMembership={() => setMembershipModalTier('certified')} />

      <main>
        {/* ================= HERO SECTION ================= */}
        <section className="border-b border-[#E2E5EA]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 pb-14 lg:pt-16 lg:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Right Column (RTL Primary): Authoritative Headline & CTA */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-8">
                <div className="space-y-6">
                  <p className="text-xs sm:text-[13px] font-medium text-[#5B6472] tracking-normal">
                    تأسست عام ١٩٩٨ · الأمانة العامة: الرياض والقاهرة · ١٨ دولة عربية
                  </p>

                  <h1 className="font-serif font-bold text-[#111827] text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.28]">
                    المرجعية المهنية لصناعة الفكر الإداري والمعايير المؤسسية في العالم العربي
                  </h1>

                  <p className="text-base sm:text-[17px] text-[#374151] leading-[1.8] max-w-[54ch]">
                    تجمع الجمعية العربية لخبراء الإدارة القيادات التنفيذية والمستشارين
                    والباحثين لتطوير أطر الحوكمة، وإعداد الدراسات الميدانية المحكمة،
                    واعتماد الخبراء الإداريين وفق معايير مهنية راسخة.
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setMembershipModalTier('certified')}
                      className="inline-flex items-center justify-center min-h-[46px] px-7 py-2.5 text-sm sm:text-[15px] font-medium text-white bg-[#12335B] hover:bg-[#0D2544] rounded-[4px] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                    >
                      تقديم طلب العضوية
                    </button>
                    <a
                      href="#research"
                      className="inline-flex items-center gap-2 min-h-[46px] px-3 py-2 text-sm sm:text-[15px] font-medium text-[#12335B] hover:text-[#0D2544] border-b border-[#12335B]/40 hover:border-[#12335B] transition-colors duration-150 whitespace-nowrap"
                    >
                      <span>استكشف التقارير والأبحاث</span>
                      <ArrowLeft className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="text-xs text-[#5B6472] leading-relaxed">
                    باب الترشح مفتوح حاليًا للدفعة الرابعة والعشرين من برنامج الزمالة
                    المهنية ولعضوية اللجان العلمية لعام ٢٠٢٧.
                  </p>
                </div>
              </div>

              {/* Left Column (RTL Visual Focal Carrier): 16:9 Architectural Forum */}
              <div className="lg:col-span-6 flex">
                <ResilientImage
                  src={ASSOCIATION_IMAGES.hero}
                  alt="مبنى ومقر الملتقى السنوي للجمعية العربية لخبراء الإدارة بتصميم معماري حجري معاصر"
                  caption="المقر الإقليمي للملتقى السنوي للجمعية العربية لخبراء الإدارة — دورة ٢٠٢٦"
                  containerClassName="w-full"
                  className="aspect-[16/10] lg:aspect-auto lg:h-full"
                  priority
                />
              </div>
            </div>

            {/* Full-Width 4-Column Institutional Evidence Strip (Below Hero Split) */}
            <div className="mt-14 pt-10 border-t border-[#E2E5EA] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {IMPACT_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1.5">
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-[#12335B] tabular-nums">
                    {metric.value}
                  </div>
                  <div className="text-sm font-semibold text-[#111827]">
                    {metric.label}
                  </div>
                  <p className="text-xs text-[#5B6472] leading-relaxed">
                    {metric.context}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SECTION 01: MISSION & CORE PILLARS ================= */}
        <section id="about" className="py-20 lg:py-24 border-b border-[#E2E5EA]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              {/* Editorial Narrative & Auditorium Photo */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#8E6E34]">
                    ٠١ · عن الجمعية ومسارات العمل
                  </p>
                  <h2 className="font-serif text-3xl sm:text-[38px] font-bold text-[#111827] leading-[1.3]">
                    أربعة مسارات عملية لرفع كفاءة الإدارة العربية
                  </h2>
                  <p className="text-[15px] text-[#374151] leading-[1.85]">
                    تعمل الجمعية حلقة وصل بين المعرفة الإدارية المحكمة والتطبيق
                    التنفيذي اليومي داخل المؤسسات الحكومية والشركات الكبرى، بعيدًا عن
                    الشعارات النظرية غير القابلة للقياس.
                  </p>
                </div>

                <ResilientImage
                  src={ASSOCIATION_IMAGES.academy}
                  alt="قاعة المحاضرات الرئيسية في أكاديمية الزمالة التابعة للجمعية العربية لخبراء الإدارة"
                  caption="قاعة الندوات التنفيذية — برنامج الزمالة المهنية للخبراء الإداريين"
                  className="aspect-[4/3]"
                />
              </div>

              {/* Structured Editorial Numbered Pillars List */}
              <div className="lg:col-span-7 divide-y divide-[#E2E5EA] border-t border-b border-[#E2E5EA]">
                {CORE_PILLARS.map((pillar) => (
                  <article key={pillar.index} className="py-7 first:pt-6 last:pb-6">
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                      <div className="sm:col-span-2 font-serif text-2xl font-bold text-[#8E6E34] tabular-nums">
                        {pillar.index}
                      </div>
                      <div className="sm:col-span-10 space-y-2.5">
                        <h3 className="font-serif text-2xl font-bold text-[#111827]">
                          {pillar.title}
                        </h3>
                        <p className="text-[15px] text-[#374151] leading-[1.8]">
                          {pillar.description}
                        </p>
                        <p className="text-xs font-medium text-[#5B6472] pt-1">
                          {pillar.deliverable}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 02: RESEARCH & PUBLICATIONS ARCHIVE ================= */}
        <section
          id="research"
          className="py-20 lg:py-24 bg-[#F2F3F5]/65 border-b border-[#E2E5EA]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
            {/* Section Header + Working Category Filter Tabs */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D8DCE3]">
              <div className="space-y-2.5 max-w-2xl">
                <p className="text-xs font-medium text-[#8E6E34]">
                  ٠٢ · مرصد الأبحاث والإصدارات المحكمة
                </p>
                <h2 className="font-serif text-3xl sm:text-[38px] font-bold text-[#111827] leading-[1.3]">
                  التقارير المرجعية وأوراق السياسات الإدارية
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="تصفية الإصدارات حسب المسار"
                className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[#D8DCE3] rounded-[6px]"
              >
                {RESEARCH_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-[13px] font-medium rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#12335B] text-white'
                          : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#F2F3F5]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3-Tier Editorial Salience Layout */}
            {leadPublication && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Tier 1: Lead Featured Report (Col-span-7) */}
                <article className="lg:col-span-7 bg-white border border-[#E2E5EA] rounded-[6px] overflow-hidden">
                  {leadPublication.image && (
                    <ResilientImage
                      src={leadPublication.image}
                      alt={leadPublication.title}
                      className="aspect-[16/10]"
                    />
                  )}
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5B6472] tabular-nums">
                      <span className="font-medium text-[#12335B]">
                        {leadPublication.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{leadPublication.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadPublication.pages} صفحة</span>
                      <span aria-hidden="true">·</span>
                      <span dir="ltr">{leadPublication.code}</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-[28px] font-bold text-[#111827] leading-[1.35]">
                      {leadPublication.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] text-[#374151] leading-[1.8]">
                      {leadPublication.abstract}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#ECEEF1]">
                      <span className="text-xs text-[#5B6472]">
                        {leadPublication.authors}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActivePublication(leadPublication)}
                        className="inline-flex items-center gap-2 min-h-[40px] px-5 py-2 text-sm font-medium text-white bg-[#12335B] hover:bg-[#0D2544] rounded-[4px] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                      >
                        <span>قراءة الملخص والنتائج</span>
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>

                {/* Tier 2 & 3: Archive Column (Col-span-5) */}
                <div className="lg:col-span-5 divide-y divide-[#D8DCE3] border-t border-b border-[#D8DCE3]">
                  {secondaryPublications.length > 0 ? (
                    secondaryPublications.map((pub) => (
                      <article key={pub.id} className="py-6 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5B6472] tabular-nums">
                          <span className="font-medium text-[#8E6E34]">
                            {pub.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{pub.date}</span>
                          <span aria-hidden="true">·</span>
                          <span>{pub.readTime}</span>
                        </div>
                        <h3 className="font-serif text-xl font-bold text-[#111827] leading-snug">
                          <button
                            type="button"
                            onClick={() => setActivePublication(pub)}
                            className="text-right hover:text-[#12335B] transition-colors duration-150 cursor-pointer"
                          >
                            {pub.title}
                          </button>
                        </h3>
                        <p className="text-sm text-[#4B5563] leading-relaxed">
                          {pub.subtitle}
                        </p>
                        <div className="pt-1 flex items-center justify-between gap-4">
                          <span className="text-xs text-[#5B6472] truncate">
                            {pub.authors}
                          </span>
                          <button
                            type="button"
                            onClick={() => setActivePublication(pub)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#12335B] hover:text-[#0D2544] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>استعراض</span>
                            <ArrowLeft className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </article>
                    ))
                  ) : (
                    <div className="py-10 text-sm text-[#4B5563] space-y-3">
                      <p>
                        يعرض الإصدار الرئيسي المجاور أحدث دراسة منشورة ضمن مسار «
                        {selectedCategory}».
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedCategory('الكل')}
                        className="text-sm font-medium text-[#12335B] hover:underline cursor-pointer"
                      >
                        عرض جميع الإصدارات البحثية
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ================= SECTION 03: EXECUTIVE FORUMS & EVENTS ================= */}
        <section id="events" className="py-20 lg:py-24 border-b border-[#E2E5EA]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-medium text-[#8E6E34]">
                  ٠٣ · جدول الملتقيات والطاولات التنفيذية
                </p>
                <h2 className="font-serif text-3xl sm:text-[38px] font-bold text-[#111827] leading-[1.3]">
                  الفعاليات الإقليمية وبرامج الزمالة القادمة
                </h2>
                <p className="text-[15px] text-[#374151] leading-[1.8] max-w-2xl">
                  ملتقيات مهنية مركّزة تُعقد في العواصم العربية بمقاعد محدودة لضمان
                  عمق النقاش وتبادل الخبرات العملية بين صانعي القرار.
                </p>
              </div>
              <div className="lg:col-span-5">
                <ResilientImage
                  src={ASSOCIATION_IMAGES.roundtable}
                  alt="قيادات تنفيذية ومستشارون عرب في طاولة حوار استراتيجية مغلقة"
                  caption="إحدى جلسات الطاولة المستديرة للتخطيط التنظيمي — الربع الثالث ٢٠٢٦"
                  className="aspect-[16/10]"
                />
              </div>
            </div>

            {/* Clean Structured Events Schedule Ledger */}
            <div className="divide-y divide-[#E2E5EA] border-t border-b border-[#E2E5EA]">
              {UPCOMING_EVENTS.map((evt) => {
                const isBooked = Boolean(bookedEventIds[evt.id]);
                const remaining = isBooked
                  ? Math.max(0, evt.seatsRemaining - 1)
                  : evt.seatsRemaining;

                return (
                  <article
                    key={evt.id}
                    className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
                  >
                    <div className="lg:col-span-3 space-y-1">
                      <div className="text-sm font-semibold text-[#111827] tabular-nums">
                        {evt.date}
                      </div>
                      <div className="text-xs text-[#5B6472]">
                        {evt.city} · {evt.type}
                      </div>
                    </div>

                    <div className="lg:col-span-6 space-y-2">
                      <h3 className="font-serif text-2xl font-bold text-[#111827] leading-snug">
                        {evt.title}
                      </h3>
                      <p className="text-sm text-[#4B5563] leading-relaxed">
                        {evt.summary}
                      </p>
                      <p className="text-xs text-[#5B6472] pt-1">
                        {evt.venue} · {evt.leadSpeaker}
                      </p>
                    </div>

                    <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3">
                      <span className="text-xs text-[#5B6472] tabular-nums">
                        المتاح: {remaining} مقعدًا
                      </span>
                      {isBooked ? (
                        <span className="inline-flex items-center min-h-[40px] px-4 py-2 text-xs font-semibold text-[#14532D] bg-[#F0FDF4] border border-[#BBF7D0] rounded-[4px] whitespace-nowrap">
                          تم تأكيد حجز مقعدك
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveEvent(evt)}
                          className="min-h-[42px] px-5 py-2 text-sm font-medium text-[#12335B] bg-white border border-[#12335B] hover:bg-[#12335B] hover:text-white rounded-[4px] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                        >
                          حجز مقعد
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= SECTION 04: ADVISORY COUNCIL & PROOF ================= */}
        <section
          id="council"
          className="py-20 lg:py-24 bg-[#F2F3F5]/65 border-b border-[#E2E5EA]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-14">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-medium text-[#8E6E34]">
                ٠٤ · الهيئة الاستشارية ومجلس الإدارة
              </p>
              <h2 className="font-serif text-3xl sm:text-[38px] font-bold text-[#111827] leading-[1.3]">
                قيادات علمية وتنفيذية تشرف على المعايير المهنية
              </h2>
              <p className="text-[15px] text-[#374151] leading-[1.8]">
                يضم المجلس الاستشاري نخبة من الخبراء والأكاديميين وأعضاء مجالس
                الإدارات الذين يضعون معايير الاعتماد ويحكّمون الإصدارات البحثية.
              </p>
            </div>

            {/* Interactive Expandable Council Roster */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ADVISORY_BOARD.map((member) => {
                const isExpanded = expandedMemberId === member.id;
                return (
                  <article
                    key={member.id}
                    className="bg-white border border-[#E2E5EA] rounded-[6px] p-6 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="text-xs text-[#5B6472]">
                        {member.city} · {member.experienceYears}
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-[#111827]">
                        {member.name}
                      </h3>
                      <p className="text-sm font-medium text-[#12335B]">
                        {member.role}
                      </p>
                      <p className="text-xs text-[#4B5563] leading-relaxed">
                        {member.institution}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#ECEEF1] space-y-3">
                      <div className="text-xs text-[#5B6472]">
                        التخصص: <span className="text-[#111827]">{member.specialty}</span>
                      </div>

                      {isExpanded && (
                        <p className="text-sm text-[#374151] leading-[1.75]">
                          {member.bio}
                        </p>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedMemberId(isExpanded ? null : member.id)
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#12335B] hover:text-[#0D2544] cursor-pointer"
                      >
                        <span>{isExpanded ? 'إخفاء السيرة المختصرة' : 'عرض السيرة المختصرة'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Adjacent Attributable Executive Proof (Testimonials with Concrete Outcomes) */}
            <div className="pt-10 border-t border-[#D8DCE3] grid grid-cols-1 lg:grid-cols-2 gap-10">
              {TESTIMONIALS.map((item) => (
                <blockquote key={item.id} className="space-y-4">
                  <p className="font-serif text-xl sm:text-[22px] text-[#111827] leading-[1.7]">
                    «{item.quote}»
                  </p>
                  <footer className="space-y-1 pt-2 border-t border-[#E2E5EA]">
                    <div className="text-sm font-semibold text-[#111827]">
                      {item.author}
                    </div>
                    <div className="text-xs text-[#4B5563]">
                      {item.role} · {item.organization}
                    </div>
                    <div className="text-xs font-medium text-[#8E6E34] pt-0.5 tabular-nums">
                      الأثر الموثق: {item.outcome}
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SECTION 05: MEMBERSHIP TIERS & DIRECT INQUIRY ================= */}
        <section id="membership" className="py-20 lg:py-24">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-16">
            {/* Membership Header */}
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-medium text-[#8E6E34]">
                ٠٥ · بوابة العضوية والاعتماد المهني
              </p>
              <h2 className="font-serif text-3xl sm:text-[38px] font-bold text-[#111827] leading-[1.3]">
                مسارات الانضمام للأفراد والمؤسسات
              </h2>
              <p className="text-[15px] text-[#374151] leading-[1.8]">
                اختر المسار الملائم لخبرتك المهنية أو نطاق عمل مؤسستك. تخضع طلبات
                الاعتماد لمراجعة مهنية محايدة قبل تفعيل العضوية.
              </p>
            </div>

            {/* 3-Column Membership Ledger */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {MEMBERSHIP_TIERS.map((tier) => (
                <article
                  key={tier.id}
                  className={`flex flex-col justify-between p-7 rounded-[6px] border ${
                    tier.highlighted
                      ? 'bg-[#12335B] text-white border-[#12335B]'
                      : 'bg-white text-[#111827] border-[#E2E5EA]'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <span
                        className={`font-serif text-lg font-bold tabular-nums ${
                          tier.highlighted ? 'text-[#E5C98B]' : 'text-[#8E6E34]'
                        }`}
                      >
                        {tier.index}
                      </span>
                      {tier.highlighted && (
                        <span className="text-xs font-medium text-white/80">
                          المسار الأكثر اختيارًا للقيادات
                        </span>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-serif text-2xl font-bold">{tier.name}</h3>
                      <p
                        className={`text-sm ${
                          tier.highlighted ? 'text-white/80' : 'text-[#4B5563]'
                        }`}
                      >
                        {tier.subtitle}
                      </p>
                    </div>

                    <div
                      className={`py-4 border-y ${
                        tier.highlighted ? 'border-white/15' : 'border-[#ECEEF1]'
                      }`}
                    >
                      <div className="font-serif text-3xl font-bold tabular-nums">
                        {tier.annualFee}
                      </div>
                      <div
                        className={`mt-1 text-xs ${
                          tier.highlighted ? 'text-white/75' : 'text-[#5B6472]'
                        }`}
                      >
                        {tier.billingNote}
                      </div>
                    </div>

                    <p
                      className={`text-xs leading-relaxed ${
                        tier.highlighted ? 'text-white/85' : 'text-[#4B5563]'
                      }`}
                    >
                      <strong className="font-semibold">شرط الأهلية:</strong>{' '}
                      {tier.eligibility}
                    </p>

                    <ul className="space-y-2.5 text-sm leading-relaxed">
                      {tier.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className={`mt-1.5 text-xs ${
                              tier.highlighted ? 'text-[#E5C98B]' : 'text-[#8E6E34]'
                            }`}
                          >
                            —
                          </span>
                          <span
                            className={
                              tier.highlighted ? 'text-white/90' : 'text-[#374151]'
                            }
                          >
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-7">
                    <button
                      type="button"
                      onClick={() => setMembershipModalTier(tier.id)}
                      className={`w-full min-h-[44px] px-5 py-2.5 text-sm font-medium rounded-[4px] transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        tier.highlighted
                          ? 'bg-white text-[#12335B] hover:bg-[#F2F3F5]'
                          : 'bg-[#12335B] text-white hover:bg-[#0D2544]'
                      }`}
                    >
                      التقديم على {tier.name}
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Direct Institutional Contact & Consultation Form */}
            <div
              id="contact"
              className="pt-14 border-t border-[#E2E5EA] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
            >
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-medium text-[#8E6E34]">
                  التواصل مع الأمانة العامة
                </p>
                <h2 className="font-serif text-3xl font-bold text-[#111827] leading-snug">
                  هل تمثل مؤسسة تبحث عن شراكة بحثية أو تقييم مؤسسي؟
                </h2>
                <p className="text-sm sm:text-[15px] text-[#374151] leading-[1.8]">
                  يتولى مكتب العلاقات المؤسسية تنسيق اتفاقيات العضوية الجماعية،
                  وطلبات تقييم نضج الحوكمة، والشراكات مع الهيئات الأكاديمية والوزارات.
                </p>
                <div className="pt-4 space-y-2 text-sm text-[#4B5563] border-t border-[#E2E5EA]">
                  <p>
                    <span className="font-semibold text-[#111827]">مكتب الرياض:</span>{' '}
                    الحي الدبلوماسي، طريق الكندي، المبنى الإداري ٤
                  </p>
                  <p>
                    <span className="font-semibold text-[#111827]">مكتب القاهرة:</span>{' '}
                    الزمالك، شارع ٢٦ يوليو، الدور السادس
                  </p>
                  <p className="tabular-nums">
                    <span className="font-semibold text-[#111827]">البريد الرسمي:</span>{' '}
                    <span dir="ltr">secretariat@aame-arab.org</span>
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white border border-[#E2E5EA] rounded-[6px] p-6 sm:p-8">
                {inquirySent ? (
                  <div className="py-6 space-y-4">
                    <p className="text-xs font-medium text-[#8E6E34]">
                      تم استلام رسالتك بنجاح
                    </p>
                    <h3 className="font-serif text-2xl font-bold text-[#111827]">
                      شكرًا لتواصلك مع الأمانة العامة
                    </h3>
                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      تم تحويل استفسارك حول «{inquiryTopic}» إلى الفريق المختص،
                      وسيتم الرد على بريدك الإلكتروني خلال يومي عمل.
                    </p>
                    <button
                      type="button"
                      onClick={resetInquiry}
                      className="min-h-[42px] px-5 py-2 text-sm font-medium text-[#12335B] border border-[#12335B] hover:bg-[#12335B] hover:text-white rounded-[4px] transition-colors cursor-pointer"
                    >
                      إرسال استفسار جديد
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="inq-name"
                          className="block text-sm font-medium text-[#111827] mb-1.5"
                        >
                          الاسم الكامل *
                        </label>
                        <input
                          id="inq-name"
                          type="text"
                          value={inquiryName}
                          onChange={(e) => setInquiryName(e.target.value)}
                          placeholder="الاسم والصفة المهنية"
                          className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-[#FAF9F6] border border-[#D8DCE3] rounded-[4px] focus:bg-white focus:border-[#12335B] focus:outline-none"
                          required
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inq-email"
                          className="block text-sm font-medium text-[#111827] mb-1.5"
                        >
                          البريد الإلكتروني *
                        </label>
                        <input
                          id="inq-email"
                          type="email"
                          dir="ltr"
                          value={inquiryEmail}
                          onChange={(e) => setInquiryEmail(e.target.value)}
                          placeholder="name@organization.com"
                          className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-[#FAF9F6] border border-[#D8DCE3] rounded-[4px] focus:bg-white focus:border-[#12335B] focus:outline-none text-left"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inq-topic"
                        className="block text-sm font-medium text-[#111827] mb-1.5"
                      >
                        موضوع المراسلة
                      </label>
                      <select
                        id="inq-topic"
                        value={inquiryTopic}
                        onChange={(e) => setInquiryTopic(e.target.value)}
                        className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-[#FAF9F6] border border-[#D8DCE3] rounded-[4px] focus:bg-white focus:border-[#12335B] focus:outline-none"
                      >
                        <option value="العضوية المؤسسية والشراكات">
                          العضوية المؤسسية والشراكات
                        </option>
                        <option value="برنامج الزمالة واعتماد الخبراء">
                          برنامج الزمالة واعتماد الخبراء
                        </option>
                        <option value="النشر العلمي والأبحاث المحكمة">
                          النشر العلمي والأبحاث المحكمة
                        </option>
                        <option value="تنظيم ورشة تنفيذية أو تقييم حوكمة">
                          تنظيم ورشة تنفيذية أو تقييم حوكمة
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inq-message"
                        className="block text-sm font-medium text-[#111827] mb-1.5"
                      >
                        تفاصيل الطلب أو الاستفسار *
                      </label>
                      <textarea
                        id="inq-message"
                        rows={4}
                        value={inquiryMessage}
                        onChange={(e) => setInquiryMessage(e.target.value)}
                        placeholder="اكتب نبذة مختصرة عن الجهة ونطاق التعاون أو الاستفسار المطلوب..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D8DCE3] rounded-[4px] focus:bg-white focus:border-[#12335B] focus:outline-none resize-y"
                        required
                      />
                    </div>

                    {inquiryError && (
                      <p
                        role="alert"
                        className="text-sm text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2.5 rounded-[4px]"
                      >
                        {inquiryError}
                      </p>
                    )}

                    <div className="pt-1 flex justify-end">
                      <button
                        type="submit"
                        className="min-h-[44px] px-7 py-2.5 text-sm font-medium text-white bg-[#12335B] hover:bg-[#0D2544] rounded-[4px] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                      >
                        إرسال المراسلة
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= QUIET INSTITUTIONAL FOOTER ================= */}
      <footer className="border-t border-[#D8DCE3] bg-[#F2F3F5]/80">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="font-serif text-xl font-bold text-[#111827]">
                الجمعية العربية لخبراء الإدارة
              </div>
              <p className="text-xs text-[#5B6472]">
                هيئة مهنية وعلمية مستقلة · الأمانة العامة: الرياض والقاهرة
              </p>
            </div>

            <nav
              aria-label="روابط التذييل"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#4B5563]"
            >
              <a href="#about" className="hover:text-[#111827] transition-colors">
                عن الجمعية
              </a>
              <a href="#research" className="hover:text-[#111827] transition-colors">
                الأبحاث
              </a>
              <a href="#events" className="hover:text-[#111827] transition-colors">
                الملتقيات
              </a>
              <a href="#membership" className="hover:text-[#111827] transition-colors">
                العضوية
              </a>
              <button
                type="button"
                onClick={() => setCharterOpen(true)}
                className="hover:text-[#111827] transition-colors cursor-pointer"
              >
                ميثاق السلوك المهني
              </button>
            </nav>
          </div>

          <div className="pt-6 border-t border-[#D8DCE3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#5B6472]">
            <p>© ٢٠٢٦ الجمعية العربية لخبراء الإدارة. جميع الحقوق محفوظة.</p>
            <p>ترخيص العمل المهني العربي رقم ١٩٩٨/٤١٢</p>
          </div>
        </div>
      </footer>

      {/* ================= INTERACTIVE MODALS ================= */}
      {membershipModalTier && (
        <MembershipModal
          initialTier={membershipModalTier}
          onClose={() => setMembershipModalTier(null)}
        />
      )}

      {activeEvent && (
        <EventRegistrationModal
          event={activeEvent}
          onClose={() => setActiveEvent(null)}
          onBooked={handleEventBooked}
        />
      )}

      {activePublication && (
        <PublicationReaderModal
          publication={activePublication}
          onClose={() => setActivePublication(null)}
        />
      )}

      {charterOpen && <CharterModal onClose={() => setCharterOpen(false)} />}
    </div>
  );
}
