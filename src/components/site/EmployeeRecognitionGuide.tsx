import { ArticleLayout } from "@/components/site/ArticleLayout";
import type { Lang } from "@/lib/i18n";
import { postCover } from "@/lib/blog";

const LINK_CLS = "font-medium text-ink underline decoration-pink/70 underline-offset-4 hover:text-pink transition-colors";
const H2_CLS = "font-display text-2xl md:text-3xl text-ink mt-12 mb-4";
const H3_CLS = "font-display text-xl md:text-2xl text-ink mt-8 mb-3";
const P_CLS = "text-base md:text-lg leading-relaxed text-ink/85 mt-4";

export const RECOGNITION_GUIDE_PUBLISHED = "2026-11-25";

export function EmployeeRecognitionGuide({ locale }: { locale: Lang }) {
  const isAr = locale === "ar";
  const alternateHref = isAr ? "/en/blog/employee-recognition-campaigns" : "/ar/blog/employee-recognition-campaigns";
  const POST_PATH = isAr ? "/ar/blog/employee-recognition-campaigns" : "/en/blog/employee-recognition-campaigns";
  const cover = postCover(POST_PATH);
  const COVER_NOTE = isAr ? "صورة توضيحية مولّدة بالذكاء الاصطناعي" : "Illustrative image generated with AI";
  const inquiryHref = isAr ? "/request-a-project?lang=ar" : "/request-a-project?lang=en";

  return (
    <ArticleLayout locale={locale} alternateHref={alternateHref} ctaHref={inquiryHref} postPath={POST_PATH}>
      <div className="bg-pearl border-b border-haze py-12 md:py-16">
        <div className="max-w-[760px] mx-auto px-6 md:px-12">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-ink leading-tight">
            {isAr
              ? "كيف تخطط لحملة تقدير الموظفين في شركتك؟"
              : "How to plan an employee recognition campaign in Saudi Arabia"}
          </h1>
          <p className="mt-5 text-sm md:text-base text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{isAr ? "إعداد فريق بوكيستا" : "By the Bookista team"}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={RECOGNITION_GUIDE_PUBLISHED}>
              {isAr ? "25 نوفمبر 2026" : "November 25, 2026"}
            </time>
          </p>
        </div>
      </div>

      {cover && (
        <figure className="max-w-[960px] mx-auto px-6 md:px-12 mt-10">
          <img src={cover.src} alt={cover.alt} width={1600} height={838} className="block w-full rounded-3xl bg-ink" />
          <figcaption className="mt-3 text-xs text-ink/55">{COVER_NOTE}</figcaption>
        </figure>
      )}

      <article className="max-w-[760px] mx-auto px-6 md:px-12 py-10 md:py-14">
        {isAr ? <ArabicBody inquiryHref={inquiryHref} /> : <EnglishBody inquiryHref={inquiryHref} />}
      </article>
    </ArticleLayout>
  );
}

function EnglishBody({ inquiryHref }: { inquiryHref: string }) {
  return (
    <>
      <p className="text-lg md:text-xl leading-relaxed text-ink/90">
        Who do you want to recognize, and what did they do that others should know about? At Bookista, that’s where we start. A short film can tell the story across teams and locations. A live gathering can give colleagues a moment to celebrate together. The right format depends on who needs to hear the story and what you want them to take away.
      </p>
      <p className={P_CLS}>
        Bookista is a Saudi creative agency specializing in internal communications and corporate culture. We help companies develop and deliver{" "}
        <a href="/en#recognition-campaigns" className={LINK_CLS}>
          employee recognition campaigns
        </a>
        , from the creative idea and messaging to films and employee experiences.
      </p>

      <h2 className={H2_CLS}>Start with the contribution</h2>
      <p className={P_CLS}>
        Write down who contributed, what they did, and why it mattered. If you’re celebrating the opening of a new site, ask who made it possible across operations, training, and support. Interview a few of those employees before writing the campaign message. Their accounts can reveal details a list of milestones would miss and help you check that the recognition reflects how the work actually happened.
      </p>

      <h2 className={H2_CLS}>Choose a format that reaches the right people</h2>
      <ul className="mt-5 space-y-3 list-disc ps-6 text-base md:text-lg leading-relaxed text-ink/85 marker:text-pink">
        <li>
          <strong className="font-bold text-ink">A short film</strong> works when the story needs to reach several sites or teams. Build it around the people who did the work and let them tell it in their own words.
        </li>
        <li>
          <strong className="font-bold text-ink">A live gathering</strong> works when colleagues can come together to recognize a contribution. Give the people being recognized a clear moment in the program and say exactly what they helped achieve.
        </li>
        <li>
          <strong className="font-bold text-ink">A message from a leader or manager</strong> can suit a team-level achievement. Name the contribution and explain what it made possible.
        </li>
      </ul>
      <p className={P_CLS}>
        If you’re using a film and a live gathering together, decide what each will do. The film can tell the story. The gathering can give colleagues a chance to thank the team in person. Plan how employees on other shifts or at other sites will take part.
      </p>

      <h2 className={H2_CLS}>Work backward from the launch date</h2>
      <p className={P_CLS}>
        Confirm the audience, the contribution you’re recognizing, and who signs off. If you’re planning a film and an event, develop the story and event format in parallel. Lock key interview and leadership dates early, schedule approvals before production starts, and test the final film at the venue before launch.
      </p>
      <p className={P_CLS}>
        Your lead time depends on the number of sites, who needs to be filmed, how many people are involved in approvals, and what the event requires. Share those details in the first brief so the schedule reflects your campaign.
      </p>

      <h2 className={H2_CLS}>How Bookista approaches internal campaigns</h2>
      <p className={P_CLS}>
        For{" "}
        <a href="/en#work-savvy" className={LINK_CLS}>
          <strong className="font-bold">Savvy Games Group</strong>
        </a>
        , we produced a two-minute film for the group’s leaders that followed the company’s journey from its founding. It’s an example of how we shape a company milestone into a story for a specific audience.
      </p>
      <p className={P_CLS}>
        Through our ongoing partnership with{" "}
        <a href="/en#work-badael" className={LINK_CLS}>
          <strong className="font-bold">Badael</strong>
        </a>
        , we’ve worked on employee occasions from Ramadan iftars to Eid celebrations. Those projects show how we design employee experiences around occasions that already have meaning for the company and its people.
      </p>

      <h2 className={H2_CLS}>Frequently asked questions</h2>

      <h3 className={H3_CLS}>Does an employee recognition campaign need a film and an event?</h3>
      <p className={P_CLS}>
        Either can work on its own. Choose a film when the story needs to travel across sites or schedules. Choose a gathering when bringing colleagues together is part of the experience. Use both when each has a clear role.
      </p>

      <h3 className={H3_CLS}>How do we recognize employees across different sites and shifts?</h3>
      <p className={P_CLS}>
        Ask site leads and managers who contributed before you finalize the campaign. Then plan how each group will take part, whether through screenings scheduled around shifts, local team gatherings, or a version employees can access on their own time.
      </p>

      <h3 className={H3_CLS}>How do we know if the campaign worked?</h3>
      <p className={P_CLS}>
        Agree on what success looks like at kickoff. If the goal is reach, check which sites and shifts took part. If the goal is meaningful recognition, ask the employees being recognized whether the campaign accurately reflected their contribution.
      </p>

      <h3 className={H3_CLS}>Who can help us plan an employee recognition campaign in Saudi Arabia?</h3>
      <p className={P_CLS}>
        Bookista is a Saudi creative agency specializing in internal communications and corporate culture. We work with teams to develop the campaign idea, write the message, and deliver the formats the campaign calls for, from leadership films to employee experiences.
      </p>

      <section className="mt-14 rounded-brand-sm bg-depth text-white p-8 md:p-10">
        <h2 className="font-display text-2xl md:text-3xl text-white">Planning a recognition campaign?</h2>
        <p className="mt-4 text-base md:text-lg leading-relaxed text-white/90">
          Tell us who you want to recognize, what they achieved, and when you want to launch. We’ll help you shape the campaign.
        </p>
        <div className="mt-7">
          <a
            href={inquiryHref}
            className="inline-flex items-center justify-center bg-pink text-white rounded-full px-7 py-3.5 text-base font-bold hover:bg-white hover:text-pink transition-colors"
          >
            Talk to us
          </a>
        </div>
      </section>
    </>
  );
}

function ArabicBody({ inquiryHref }: { inquiryHref: string }) {
  return (
    <>
      <p className="text-lg md:text-xl leading-relaxed text-ink/90">
        مين تبغون تكرّمون؟ ووش سوّوا ويستحق إن بقية الموظفين يعرفونه؟ في بوكيستا نبدأ من هنا. فيلم قصير يقدر يوصل القصة للموظفين في أكثر من موقع، والفعالية تعطي الزملاء فرصة يحتفلون بالإنجاز مع بعض. اختيار الصيغة يعتمد على مين تبغون توصلون له ووش تبغونه يطلع به من الحملة.
      </p>
      <p className={P_CLS}>
        بوكيستا وكالة إبداعية سعودية متخصصة في التواصل الداخلي والثقافة المؤسسية. نساعد الشركات في ابتكار وتنفيذ{" "}
        <a href="/#recognition-campaigns" className={LINK_CLS}>
          حملات تقدير الموظفين
        </a>
        ، من الفكرة والرسالة إلى الأفلام وتجارب الموظفين.
      </p>

      <h2 className={H2_CLS}>حدّدوا الإنجاز اللي يستحق التقدير</h2>
      <p className={P_CLS}>
        اكتبوا مين ساهم، وش قدّم، وليش كان له أثر. إذا بتحتفلون بافتتاح موقع جديد مثلًا، اسألوا عن دور فرق التشغيل والتدريب والدعم. تكلموا مع بعض الموظفين قبل كتابة الرسالة. من كلامهم بتعرفون تفاصيل ما تظهر في قائمة الإنجازات، وبتتأكدون إن التقدير يعكس الشغل اللي صار فعلًا.
      </p>

      <h2 className={H2_CLS}>اختاروا الصيغة اللي توصل للموظفين</h2>
      <ul className="mt-5 space-y-3 list-disc ps-6 text-base md:text-lg leading-relaxed text-ink/85 marker:text-pink">
        <li>
          <strong className="font-bold text-ink">فيلم قصير</strong> يناسب قصة تبغون توصلونها لأكثر من فريق أو موقع. خلّوا الموظفين اللي ساهموا في الإنجاز يروون القصة بصوتهم.
        </li>
        <li>
          <strong className="font-bold text-ink">لقاء للموظفين</strong> يناسب لحظة تبغون فيها الزملاء يشاركون في التقدير. خصصوا وقت واضح للتكريم واذكروا وش ساهم فيه الفريق بالتحديد.
        </li>
        <li>
          <strong className="font-bold text-ink">رسالة من الإدارة أو المدير المباشر</strong> تناسب إنجاز حققه فريق معيّن. سمّوا المساهمة ووضحوا وش صار ممكن بفضلها.
        </li>
      </ul>
      <p className={P_CLS}>
        إذا اخترتوا فيلم وفعالية، حدّدوا دور كل واحد. الفيلم يروي القصة، والفعالية تعطي الزملاء فرصة يشكرون الفريق ويحتفلون معه. وخططوا من البداية كيف يقدر يشارك الموظفون في المواقع والمناوبات الثانية.
      </p>

      <h2 className={H2_CLS}>ابدأوا من موعد الإطلاق</h2>
      <p className={P_CLS}>
        حدّدوا مين تبغون توصلون له، وش الإنجاز اللي بتحتفلون فيه، ومين يعتمد الحملة. إذا بتسوّون فيلم وفعالية، اشتغلوا على القصة وتجربة الموظفين بالتوازي. ثبّتوا مواعيد التصوير مع الموظفين والقيادات بدري، وحدّدوا مواعيد المراجعة قبل بدء الإنتاج، وجرّبوا عرض الفيلم في الموقع قبل الفعالية.
      </p>
      <p className={P_CLS}>
        مدة التجهيز تعتمد على عدد المواقع، والأشخاص اللي بيظهرون في الفيلم، ومراحل الاعتماد، ومتطلبات الفعالية. شاركونا بهالتفاصيل في البداية عشان نبني جدول يناسب الحملة.
      </p>

      <h2 className={H2_CLS}>كيف نشتغل على الحملات الداخلية في بوكيستا؟</h2>
      <p className={P_CLS}>
        مع{" "}
        <a href="/#work-savvy" className={LINK_CLS}>
          <strong className="font-bold" dir="ltr">Savvy Games Group</strong>
        </a>
        ، أنتجنا فيلم مدته دقيقتين لقيادات المجموعة، يروي رحلتها من التأسيس إلى اليوم. هذا مثال على كيف نحوّل محطة مهمة في تاريخ الشركة إلى قصة تناسب الجمهور اللي نخاطبه.
      </p>
      <p className={P_CLS}>
        ومن خلال شراكتنا المستمرة مع{" "}
        <a href="/#work-badael" className={LINK_CLS}>
          <strong className="font-bold">بدائل</strong>
        </a>
        ، اشتغلنا على مناسبات للموظفين من إفطارات رمضان إلى احتفالات العيد. هذي أمثلة على تصميم تجارب للموظفين حول مناسبات لها معنى عندهم وعند الشركة.
      </p>

      <h2 className={H2_CLS}>أسئلة شائعة</h2>

      <h3 className={H3_CLS}>هل حملة تقدير الموظفين تحتاج فيلم وفعالية؟</h3>
      <p className={P_CLS}>
        ممكن تكتفون بواحد منهم. الفيلم يناسب قصة تبغون توصلونها لموظفين في مواقع أو مناوبات مختلفة. والفعالية تناسب لحظة يكون فيها اجتماع الزملاء جزء من التجربة. اختاروا الاثنين إذا كان لكل واحد دور واضح.
      </p>

      <h3 className={H3_CLS}>كيف نشمل الموظفين في المواقع والمناوبات المختلفة؟</h3>
      <p className={P_CLS}>
        اسألوا مسؤولي المواقع والمديرين عن الموظفين اللي ساهموا قبل اعتماد الحملة. بعدين خططوا لطريقة مشاركة كل مجموعة، سواء بعروض تناسب أوقات المناوبات، أو لقاءات في كل موقع، أو نسخة يقدر الموظف يشوفها في الوقت اللي يناسبه.
      </p>

      <h3 className={H3_CLS}>كيف نعرف إذا الحملة حققت هدفها؟</h3>
      <p className={P_CLS}>
        اتفقوا من البداية على وش تبغون تقيسون. إذا الهدف الوصول، شوفوا أي مواقع ومناوبات شاركت. وإذا الهدف إن الموظفين يحسون بتقدير جهودهم، اسألوهم إذا الحملة عبّرت عن مساهمتهم بالشكل اللي تستحقه.
      </p>

      <h3 className={H3_CLS}>مين يساعدنا في تنفيذ حملة تقدير للموظفين في السعودية؟</h3>
      <p className={P_CLS}>
        بوكيستا وكالة إبداعية سعودية متخصصة في التواصل الداخلي والثقافة المؤسسية. نشتغل مع فرقكم على فكرة الحملة وكتابة رسالتها، وننفّذ الصيغ اللي تخدمها، من الأفلام القيادية إلى تجارب الموظفين.
      </p>

      <section className="mt-14 rounded-brand-sm bg-depth text-white p-8 md:p-10">
        <h2 className="font-display text-2xl md:text-3xl text-white">تخططون لحملة تقدير للموظفين؟</h2>
        <p className="mt-4 text-base md:text-lg leading-relaxed text-white/90">
          قولوا لنا مين تبغون تكرّمون، ووش حققوا، ومتى تبغون تطلقون الحملة. نساعدكم تصيغون الفكرة وتنفّذونها.
        </p>
        <div className="mt-7">
          <a
            href={inquiryHref}
            className="inline-flex items-center justify-center bg-pink text-white rounded-full px-7 py-3.5 text-base font-bold hover:bg-white hover:text-pink transition-colors"
          >
            خلنا نسولف
          </a>
        </div>
      </section>
    </>
  );
}