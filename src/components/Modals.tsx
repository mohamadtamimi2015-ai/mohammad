import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import {
  MEMBERSHIP_TIERS,
  type ForumEvent,
  type MembershipTier,
  type ResearchPublication,
} from '../data/associationData';

interface ModalFrameProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
}

function ModalFrame({
  title,
  subtitle,
  onClose,
  children,
  maxWidthClass = 'max-w-2xl',
}: ModalFrameProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111827]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className={`w-full ${maxWidthClass} max-h-[90vh] overflow-y-auto bg-[#FAF9F6] border border-[#D8DCE3] rounded-[6px] shadow-xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 sm:px-8 py-5 bg-[#FAF9F6] border-b border-[#E2E5EA]">
          <div>
            <h2
              id="modal-title"
              className="font-serif text-2xl font-bold text-[#111827] leading-snug"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-sm text-[#4B5563]">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق النافذة"
            className="inline-flex items-center justify-center w-10 h-10 shrink-0 text-[#4B5563] hover:text-[#111827] hover:bg-[#ECEEF1] rounded-[4px] transition-colors duration-150 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="px-6 sm:px-8 py-6">{children}</div>
      </div>
    </div>
  );
}

/* ---------------- Membership Application Modal ---------------- */

interface MembershipModalProps {
  initialTier: MembershipTier['id'];
  onClose: () => void;
}

export function MembershipModal({ initialTier, onClose }: MembershipModalProps) {
  const [tier, setTier] = useState<MembershipTier['id']>(initialTier);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [country, setCountry] = useState('المملكة العربية السعودية');
  const [yearsExp, setYearsExp] = useState('8-15');
  const [specialty, setSpecialty] = useState('الحوكمة المؤسسية');
  const [error, setError] = useState('');
  const [referenceCode, setReferenceCode] = useState<string | null>(null);

  const selectedTierObj =
    MEMBERSHIP_TIERS.find((t) => t.id === tier) ?? MEMBERSHIP_TIERS[1];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !organization.trim()) {
      setError('يرجى استكمال جميع الحقول الإلزامية قبل إرسال الطلب.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('يرجى إدخال بريد إلكتروني صحيح للتواصل الرسمي.');
      return;
    }
    setError('');
    const randomSuffix = String(Math.floor(1000 + Math.random() * 9000));
    setReferenceCode(`AAME-2026-${randomSuffix}`);
  };

  return (
    <ModalFrame
      title="تقديم طلب العضوية والاعتماد"
      subtitle="تُراجع الطلبات من قِبل لجنة القبول والاعتماد خلال خمسة أيام عمل."
      onClose={onClose}
    >
      {referenceCode ? (
        <div className="py-4 space-y-6">
          <div className="p-6 bg-white border border-[#E2E5EA] rounded-[4px] space-y-3">
            <p className="text-xs font-medium text-[#8E6E34]">
              تم استلام الطلب بنجاح · رقم المرجع{' '}
              <span className="tabular-nums font-semibold" dir="ltr">
                {referenceCode}
              </span>
            </p>
            <h3 className="font-serif text-2xl font-bold text-[#111827]">
              شكرًا لتقدمك بالانضمام، {fullName}
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              تم تسجيل طلبك في مسار{' '}
              <strong className="text-[#111827]">{selectedTierObj.name}</strong>{' '}
              ({selectedTierObj.annualFee} سنويًا). ستصلك رسالة تأكيد تتضمن متطلبات
              المستندات المهنية على البريد الإلكتروني{' '}
              <span dir="ltr" className="text-[#111827] font-medium">
                {email}
              </span>
              .
            </p>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] px-6 py-2 text-sm font-medium text-white bg-[#12335B] hover:bg-[#0D2544] rounded-[4px] transition-colors duration-150 cursor-pointer"
            >
              العودة إلى الصفحة الرئيسية
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Tier Selector */}
          <div>
            <label className="block text-sm font-medium text-[#111827] mb-2">
              فئة العضوية المطلوبة
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {MEMBERSHIP_TIERS.map((item) => {
                const active = tier === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTier(item.id)}
                    className={`text-right p-3.5 rounded-[4px] border transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'bg-[#12335B] text-white border-[#12335B]'
                        : 'bg-white text-[#111827] border-[#D8DCE3] hover:border-[#12335B]/50'
                    }`}
                  >
                    <div className="text-sm font-semibold">{item.name}</div>
                    <div
                      className={`mt-1 text-xs tabular-nums ${
                        active ? 'text-white/80' : 'text-[#5B6472]'
                      }`}
                    >
                      {item.annualFee} / سنويًا
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="member-name"
                className="block text-sm font-medium text-[#111827] mb-1.5"
              >
                الاسم الكامل *
              </label>
              <input
                id="member-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="مثال: د. فيصل السليمان"
                className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#D8DCE3] rounded-[4px] focus:border-[#12335B] focus:outline-none"
                required
              />
            </div>

            <div>
              <label
                htmlFor="member-email"
                className="block text-sm font-medium text-[#111827] mb-1.5"
              >
                البريد الإلكتروني المهني *
              </label>
              <input
                id="member-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@organization.com"
                className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#D8DCE3] rounded-[4px] focus:border-[#12335B] focus:outline-none text-left"
                required
              />
            </div>

            <div>
              <label
                htmlFor="member-phone"
                className="block text-sm font-medium text-[#111827] mb-1.5"
              >
                رقم الجوال *
              </label>
              <input
                id="member-phone"
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+966 5X XXX XXXX"
                className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#D8DCE3] rounded-[4px] focus:border-[#12335B] focus:outline-none text-left tabular-nums"
                required
              />
            </div>

            <div>
              <label
                htmlFor="member-org"
                className="block text-sm font-medium text-[#111827] mb-1.5"
              >
                جهة العمل والمنصب الحالي *
              </label>
              <input
                id="member-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="الشركة أو الجهة · المسمى الوظيفي"
                className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#D8DCE3] rounded-[4px] focus:border-[#12335B] focus:outline-none"
                required
              />
            </div>

            <div>
              <label
                htmlFor="member-country"
                className="block text-sm font-medium text-[#111827] mb-1.5"
              >
                الدولة
              </label>
              <select
                id="member-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#D8DCE3] rounded-[4px] focus:border-[#12335B] focus:outline-none"
              >
                <option value="المملكة العربية السعودية">المملكة العربية السعودية</option>
                <option value="الإمارات العربية المتحدة">الإمارات العربية المتحدة</option>
                <option value="جمهورية مصر العربية">جمهورية مصر العربية</option>
                <option value="المملكة الأردنية الهاشمية">المملكة الأردنية الهاشمية</option>
                <option value="دولة الكويت">دولة الكويت</option>
                <option value="دولة قطر">دولة قطر</option>
                <option value="مملكة البحرين">مملكة البحرين</option>
                <option value="سلطنة عُمان">سلطنة عُمان</option>
                <option value="المملكة المغربية">المملكة المغربية</option>
                <option value="دولة عربية أخرى">دولة عربية أخرى</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="member-exp"
                className="block text-sm font-medium text-[#111827] mb-1.5"
              >
                سنوات الخبرة الإدارية
              </label>
              <select
                id="member-exp"
                value={yearsExp}
                onChange={(e) => setYearsExp(e.target.value)}
                className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#D8DCE3] rounded-[4px] focus:border-[#12335B] focus:outline-none"
              >
                <option value="3-7">٣ إلى ٧ سنوات</option>
                <option value="8-15">٨ إلى ١٥ سنة</option>
                <option value="15+">أكثر من ١٥ سنة</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="member-track"
              className="block text-sm font-medium text-[#111827] mb-1.5"
            >
              المسار التخصصي الأساسي
            </label>
            <select
              id="member-track"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#D8DCE3] rounded-[4px] focus:border-[#12335B] focus:outline-none"
            >
              <option value="الحوكمة المؤسسية">الحوكمة المؤسسية ومجالس الإدارات</option>
              <option value="التحول الاستراتيجي">التحول الاستراتيجي وإدارة التغيير</option>
              <option value="القيادة التنفيذية">القيادة التنفيذية ورأس المال البشري</option>
              <option value="الاستدامة والأثر">الاستدامة وتقارير الأثر المؤسسي</option>
              <option value="التميز التشغيلي">التميز التشغيلي وإدارة المخاطر</option>
            </select>
          </div>

          {error && (
            <p role="alert" className="text-sm text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2.5 rounded-[4px]">
              {error}
            </p>
          )}

          <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-[#E2E5EA]">
            <p className="text-xs text-[#5B6472]">
              لا يتم تحصيل أي رسوم قبل موافقة لجنة القبول والاعتماد.
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] px-4 py-2 text-sm font-medium text-[#4B5563] hover:text-[#111827] transition-colors duration-150 cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="min-h-[42px] px-6 py-2 text-sm font-medium text-white bg-[#12335B] hover:bg-[#0D2544] rounded-[4px] transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                إرسال طلب العضوية
              </button>
            </div>
          </div>
        </form>
      )}
    </ModalFrame>
  );
}

/* ---------------- Event Seat Reservation Modal ---------------- */

interface EventRegistrationModalProps {
  event: ForumEvent;
  onClose: () => void;
  onBooked: (eventId: string) => void;
}

export function EventRegistrationModal({
  event,
  onClose,
  onBooked,
}: EventRegistrationModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [attendanceMode, setAttendanceMode] = useState<'in-person' | 'virtual'>('in-person');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !roleTitle.trim()) {
      setError('يرجى إدخال الاسم والبريد الإلكتروني والمسمى الوظيفي.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('صيغة البريد الإلكتروني غير صحيحة.');
      return;
    }
    setError('');
    setConfirmed(true);
    onBooked(event.id);
  };

  return (
    <ModalFrame
      title="تأكيد حجز مقعد في الفعالية"
      subtitle={`${event.title} · ${event.date} · ${event.city}`}
      onClose={onClose}
      maxWidthClass="max-w-xl"
    >
      {confirmed ? (
        <div className="space-y-5">
          <div className="p-5 bg-white border border-[#E2E5EA] rounded-[4px] space-y-2.5">
            <p className="text-xs font-medium text-[#8E6E34]">
              تم تأكيد الحجز المبدئي · {attendanceMode === 'in-person' ? 'حضور شخصي' : 'مشاركة عن بُعد'}
            </p>
            <h3 className="font-serif text-xl font-bold text-[#111827]">
              نرحب بحضورك، {name}
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              تم حجز مقعدك في <strong className="text-[#111827]">{event.title}</strong>{' '}
              المقام في {event.venue}. سيتم إرسال بطاقة الدخول وجدول الجلسات إلى{' '}
              <span dir="ltr" className="text-[#111827] font-medium">
                {email}
              </span>
              .
            </p>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] px-5 py-2 text-sm font-medium text-white bg-[#12335B] hover:bg-[#0D2544] rounded-[4px] transition-colors duration-150 cursor-pointer"
            >
              إغلاق
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="p-4 bg-[#F2F3F5] border border-[#E2E5EA] rounded-[4px] text-sm text-[#374151] space-y-1">
            <p>
              <span className="font-medium text-[#111827]">المقر:</span> {event.venue}
            </p>
            <p>
              <span className="font-medium text-[#111827]">المتحدث الرئيسي:</span>{' '}
              {event.leadSpeaker}
            </p>
            <p className="tabular-nums">
              <span className="font-medium text-[#111827]">المقاعد المتبقية:</span>{' '}
              {event.seatsRemaining} مقعدًا
            </p>
          </div>

          <div>
            <label htmlFor="evt-name" className="block text-sm font-medium text-[#111827] mb-1.5">
              الاسم الكامل *
            </label>
            <input
              id="evt-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="الاسم الثلاثي"
              className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#D8DCE3] rounded-[4px] focus:border-[#12335B] focus:outline-none"
              required
            />
          </div>

          <div>
            <label htmlFor="evt-email" className="block text-sm font-medium text-[#111827] mb-1.5">
              البريد الإلكتروني *
            </label>
            <input
              id="evt-email"
              type="email"
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@organization.com"
              className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#D8DCE3] rounded-[4px] focus:border-[#12335B] focus:outline-none text-left"
              required
            />
          </div>

          <div>
            <label htmlFor="evt-role" className="block text-sm font-medium text-[#111827] mb-1.5">
              الجهة والمسمى الوظيفي *
            </label>
            <input
              id="evt-role"
              type="text"
              value={roleTitle}
              onChange={(e) => setRoleTitle(e.target.value)}
              placeholder="مثال: مدير التخطيط المؤسسي · هيئة تطوير المدن"
              className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#D8DCE3] rounded-[4px] focus:border-[#12335B] focus:outline-none"
              required
            />
          </div>

          <div>
            <span className="block text-sm font-medium text-[#111827] mb-1.5">
              نمط المشاركة
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setAttendanceMode('in-person')}
                className={`min-h-[42px] px-4 py-2 text-sm font-medium rounded-[4px] border transition-colors cursor-pointer ${
                  attendanceMode === 'in-person'
                    ? 'bg-[#12335B] text-white border-[#12335B]'
                    : 'bg-white text-[#111827] border-[#D8DCE3] hover:border-[#12335B]/50'
                }`}
              >
                حضور شخصي
              </button>
              <button
                type="button"
                onClick={() => setAttendanceMode('virtual')}
                className={`min-h-[42px] px-4 py-2 text-sm font-medium rounded-[4px] border transition-colors cursor-pointer ${
                  attendanceMode === 'virtual'
                    ? 'bg-[#12335B] text-white border-[#12335B]'
                    : 'bg-white text-[#111827] border-[#D8DCE3] hover:border-[#12335B]/50'
                }`}
              >
                بث تفاعلي عن بُعد
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="text-sm text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2.5 rounded-[4px]">
              {error}
            </p>
          )}

          <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#E2E5EA]">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] px-4 py-2 text-sm font-medium text-[#4B5563] hover:text-[#111827] cursor-pointer"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="min-h-[42px] px-6 py-2 text-sm font-medium text-white bg-[#12335B] hover:bg-[#0D2544] rounded-[4px] transition-colors cursor-pointer"
            >
              تأكيد حجز المقعد
            </button>
          </div>
        </form>
      )}
    </ModalFrame>
  );
}

/* ---------------- Publication Reader Modal ---------------- */

interface PublicationReaderModalProps {
  publication: ResearchPublication;
  onClose: () => void;
}

export function PublicationReaderModal({
  publication,
  onClose,
}: PublicationReaderModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(publication.citation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleDownloadSummary = () => {
    const content = [
      `الجمعية العربية لخبراء الإدارة`,
      `رمز الإصدار: ${publication.code}`,
      `العنوان: ${publication.title}`,
      `العنوان الفرعي: ${publication.subtitle}`,
      `التصنيف: ${publication.category} | التاريخ: ${publication.date} | عدد الصفحات: ${publication.pages}`,
      `المؤلفون: ${publication.authors}`,
      ``,
      `الملخص التنفيذي:`,
      publication.abstract,
      ``,
      `أبرز النتائج والتوصيات:`,
      ...publication.keyFindings.map((item, i) => `${i + 1}. ${item}`),
      ``,
      `التوثيق العلمي المقترح:`,
      publication.citation,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${publication.code}-summary.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <ModalFrame
      title={publication.title}
      subtitle={`${publication.category} · ${publication.date} · ${publication.pages} صفحة · ${publication.code}`}
      onClose={onClose}
      maxWidthClass="max-w-3xl"
    >
      <div className="space-y-6">
        <div className="pb-4 border-b border-[#E2E5EA] text-sm text-[#4B5563]">
          <span className="font-medium text-[#111827]">فريق الإعداد: </span>
          {publication.authors}
        </div>

        <div className="space-y-2.5 max-w-prose">
          <h3 className="font-serif text-xl font-bold text-[#111827]">
            الملخص التنفيذي
          </h3>
          <p className="text-[15px] text-[#374151] leading-[1.85]">
            {publication.abstract}
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="font-serif text-xl font-bold text-[#111827]">
            أبرز النتائج والتوصيات
          </h3>
          <ol className="space-y-3">
            {publication.keyFindings.map((finding, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-[15px] text-[#374151] leading-[1.75]"
              >
                <span className="text-xs font-semibold text-[#8E6E34] tabular-nums pt-1.5 shrink-0">
                  0{idx + 1}
                </span>
                <span>{finding}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="p-4 bg-[#F2F3F5] border border-[#E2E5EA] rounded-[4px] space-y-2">
          <div className="text-xs font-medium text-[#5B6472]">
            التوثيق العلمي المقترح
          </div>
          <p className="text-sm text-[#1F2937] leading-relaxed">
            {publication.citation}
          </p>
        </div>

        <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E5EA]">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadSummary}
              className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 text-sm font-medium text-white bg-[#12335B] hover:bg-[#0D2544] rounded-[4px] transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>تحميل الملخص التنفيذي</span>
            </button>
            <button
              type="button"
              onClick={handleCopyCitation}
              className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-sm font-medium text-[#111827] bg-white border border-[#D8DCE3] hover:border-[#12335B] rounded-[4px] transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-[#14532D]" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'تم نسخ التوثيق' : 'نسخ التوثيق'}</span>
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] px-4 py-2 text-sm font-medium text-[#4B5563] hover:text-[#111827] cursor-pointer"
          >
            إغلاق
          </button>
        </div>
      </div>
    </ModalFrame>
  );
}

/* ---------------- Institutional Charter Modal ---------------- */

interface CharterModalProps {
  onClose: () => void;
}

export function CharterModal({ onClose }: CharterModalProps) {
  return (
    <ModalFrame
      title="ميثاق السلوك المهني والنظام الأساسي"
      subtitle="المبادئ الحاكمة لعضوية الجمعية العربية لخبراء الإدارة وممارساتها الاستشارية"
      onClose={onClose}
    >
      <div className="space-y-5 text-[15px] text-[#374151] leading-[1.85]">
        <p>
          تلتزم الجمعية العربية لخبراء الإدارة، بوصفها هيئة مهنية وعلمية مستقلة
          تأسست عام ١٩٩٨، بتعزيز النزاهة المؤسسية والشفافية والاستقلالية المهنية
          في كافة أعمال الأبحاث والاعتماد والاستشارات.
        </p>
        <div className="space-y-3 border-t border-[#E2E5EA] pt-4">
          <h3 className="font-serif text-lg font-bold text-[#111827]">
            المرتكزات الأربعة لميثاق الخبير الإداري
          </h3>
          <ul className="space-y-2.5 text-sm leading-relaxed">
            <li>
              <strong className="text-[#111827]">٠١. الاستقلالية وتعارض المصالح:</strong>{' '}
              الإفصاح المسبق عن أي علاقة تجارية أو تنظيمية قد تؤثر على حياد الرأي
              الاستشاري أو البحثي.
            </li>
            <li>
              <strong className="text-[#111827]">٠٢. سرية البيانات المؤسسية:</strong>{' '}
              صون المعلومات والوثائق التي يطلع عليها الخبير أثناء التقييم أو
              الاستشارة وعدم استخدامها خارج نطاق التكليف.
            </li>
            <li>
              <strong className="text-[#111827]">٠٣. المنهجية المبنية على الدليل:</strong>{' '}
              إسناد التوصيات الإدارية إلى بيانات قياس محكمة وتجارب مقارنة موثقة
              بعيدًا عن الانطباعات العامة.
            </li>
            <li>
              <strong className="text-[#111827]">٠٤. التطوير المهني المستمر:</strong>{' '}
              استيفاء ٣٠ ساعة سنوية من البحث أو المشاركة العلمية للحفاظ على فاعلية
              شهادة الخبير الإداري المعتمد.
            </li>
          </ul>
        </div>
        <div className="pt-3 flex justify-end border-t border-[#E2E5EA]">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] px-5 py-2 text-sm font-medium text-white bg-[#12335B] hover:bg-[#0D2544] rounded-[4px] transition-colors cursor-pointer"
          >
            إغلاق
          </button>
        </div>
      </div>
    </ModalFrame>
  );
}
