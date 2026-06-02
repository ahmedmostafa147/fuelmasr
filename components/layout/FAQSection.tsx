'use client'
import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

const faqs = [
  {
    question: 'إزاي أحسب مصروف البنزين الشهري؟',
    answer: 'بسيطة — أدخل المسافة اليومية بالكيلومتر، واستهلاك عربيتك (موجود في دليل المستخدم)، ونوع البنزين. الحاسبة بتحسبلك التكلفة اليومية والشهرية والسنوية على طول.',
  },
  {
    question: 'إيه الفرق بين بنزين 80 و92 و95؟',
    answer: 'الرقم بيمثل رقم الأوكتان — مقياس مقاومة الاحتراق المبكر. 80 هو الاقتصادي الأرخص ومناسب لمعظم السيارات القديمة. 92 هو القياسي ومناسب لمعظم السيارات الحديثة. 95 هو الممتاز للسيارات الأوروبية والرياضية اللي بتتطلبه.',
  },
  {
    question: 'هل استهلاك الوقود بيتأثر بالحرارة في مصر؟',
    answer: 'أيوه بشكل كبير. في الصيف المصري، التكييف ممكن يزيد الاستهلاك 15-25%. ركوب الزحمة بيضاعف الاستهلاك. والقيادة بسرعة ثابتة على الطريق السريع أكفأ بكتير من المدينة.',
  },
  {
    question: 'هل الأسعار دي رسمية؟',
    answer: 'الأسعار المعروضة هي الأسعار الرسمية المحددة من الحكومة المصرية. لكن دايماً تحقق من المحطة الرسمية لأن الأسعار ممكن تتغير في أي وقت. الموقع بيتحدث فور صدور أي تعديل.',
  },
  {
    question: 'إزاي أعرف استهلاك عربيتي الحقيقي؟',
    answer: 'أسهل طريقة: عبّي الخزان بالكامل وصفّر عداد المسافة. امشي عادي لحد ما يخلص ربع الخزان أو أكتر. بعدين عبّيه تاني وقسّم اللترات اللي عبيتها على الكيلومترات. مثال: 40 لتر ÷ 500 كم × 100 = 8 لتر/100كم.',
  },
  {
    question: 'البيانات بتاعتي بتتحفظ فين؟',
    answer: 'كل البيانات بتتحفظ على جهازك فقط في المتصفح (localStorage). مش بنبعت أي بيانات لسيرفرات خارجية. خصوصيتك محفوظة 100%.',
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-16 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-bold mb-4">
            <HelpCircle className="w-4 h-4" />
            أسئلة شائعة
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)]">
            عندك سؤال؟
          </h2>
          <p className="text-[var(--text-secondary)] mt-2">الأسئلة اللي بيسألها الناس أكتر</p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                openIndex === i
                  ? 'border-orange-500/30 bg-orange-500/5 shadow-sm'
                  : 'border-[var(--surface-border)] bg-[var(--surface-card)] hover:border-orange-500/20'
              }`}
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-right"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-bold text-[var(--text-primary)] text-sm sm:text-base">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-orange-500 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === i && (
                <div className="px-5 pb-5">
                  <div className="w-full h-px bg-[var(--surface-border)] mb-4" />
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
