/* Goldline portal UI: growth sections connect trust, direct-contract value, and the official comparison guide without interrupting the reading flow. */
(() => {
  const STREET_ACADEMY_PROFILE_URL =
    "https://www.street-academy.com/steachers/685282";
  const STREET_ACADEMY_EIKEN_COURSES = [
    {
      grade: "英検準2級",
      url: "https://www.street-academy.com/myclass/165687",
    },
    {
      grade: "英検準2級プラス",
      url: "https://www.street-academy.com/myclass/220176",
    },
    {
      grade: "英検2級",
      url: "https://www.street-academy.com/myclass/155464",
    },
    {
      grade: "英検準1級",
      url: "https://www.street-academy.com/myclass/197538",
    },
  ];
  const BLOG_HOME_URL = "/blog/";
  const COMPARISON_GUIDE_URL = "/hikaku/";
  const SPECIALIST_BLOGS = [
    { name: "英検合格ゼミナール", focus: "英検5級〜準1級・S-CBT", url: "/eiken/blog/", tone: "eiken" },
    { name: "逆転合格ゼミナール", focus: "不登校・通信制から大学受験", url: "/gyakuten/blog/", tone: "gyakuten" },
    { name: "進路伴走ゼミナール", focus: "不登校・通信制高校・進路", url: "/bansou/blog/", tone: "bansou" },
    { name: "Re:大学受験", focus: "浪人・社会人・再受験", url: "/retry/blog/", tone: "retry" },
  ];

  // Set an account URL here when each official channel is ready to publish.
  // Empty values intentionally render as "準備中" to avoid misleading visitors.
  const SOCIAL_CHANNELS = [
    { label: "LINE公式", key: "LINE", url: "", tone: "line" },
    { label: "X", key: "X", url: "", tone: "x" },
    { label: "Instagram", key: "IG", url: "", tone: "instagram" },
    { label: "YouTube", key: "YT", url: "", tone: "youtube" },
  ];

  const articleCards = [
{
  "category": "塾・家庭教師の選び方",
  "title": "家庭教師と塾はどちらがいい？子どもに合う学び方を選ぶ7つの視点",
  "excerpt": "集団塾・個別指導塾・家庭教師の特徴を公平に比較。学習状況や通塾負担、費用から選び方を整理します。",
  "url": "/blog/kateikyoshi-or-cram-school/",
  "date": "2026.11.07"
},
{
  "category": "家庭教師の選び方",
  "title": "オンライン家庭教師とは？対面型との違い・メリット・注意点",
  "excerpt": "授業方法や必要な準備、オンラインならではの利点と注意点を解説します。",
  "url": "/blog/what-is-online-tutor/",
  "date": "2026.11.07"
},
{
  "category": "料金・費用",
  "title": "家庭教師の料金を比較する方法｜入会金・教材費・解約条件まで確認",
  "excerpt": "授業料だけでなく入会金・教材費・追加費用・解約条件まで確認し、契約前に総額を比べる方法を解説。",
  "url": "/blog/tutor-costs-compare/",
  "date": "2027.01.01"
}
  ];

  const section = (id, className, html) => {
    const element = document.createElement("section");
    element.id = id;
    element.className = className;
    element.innerHTML = html;
    return element;
  };

  const openExternal = (url) =>
    `href="${url}" target="_blank" rel="noopener noreferrer"`;

  const contentLink = (url) =>
    url.startsWith("/") ? `href="${url}"` : openExternal(url);

  const createReasons = () =>
    section(
      "reasons",
      "ks-growth-section ks-reasons",
      `
        <div class="ks-growth-container">
          <div class="ks-growth-heading ks-growth-heading--center">
            <p class="ks-eyebrow">WHY CHOOSE YUTA SUZUKI</p>
            <h2>私が選ばれる理由</h2>
            <p>お子様の現在地を受け止め、英検・受験・学校生活のその先まで見据えて、学びの伴走者であり続けます。</p>
          </div>
          <div class="ks-reasons-grid">
            <article class="ks-reason-card">
              <span class="ks-reason-number">01</span>
              <h3>トッププロ認定に<br>裏付けられた指導力</h3>
              <p>複数の家庭教師センターでプロ認定を受け、そのうち3社ではトッププロに認定されています。20年超の経験を、目の前のお子様に合う指導へ落とし込みます。</p>
            </article>
            <article class="ks-reason-card">
              <span class="ks-reason-number">02</span>
              <h3>悩みを分断しない<br>一人の担当講師</h3>
              <p>英検、受験、不登校、通信制高校、発達特性。状況が変わっても講師を替えず、学習の背景を理解した一人が継続して支援します。</p>
            </article>
            <article class="ks-reason-card">
              <span class="ks-reason-number">03</span>
              <h3>目標から逆算する<br>学習戦略</h3>
              <p>「今できないこと」だけでなく、検定・進学・将来の選択肢まで見通して、無理のない優先順位と具体的な学習計画を一緒に整えます。</p>
            </article>
            <article class="ks-reason-card">
              <span class="ks-reason-number">04</span>
              <h3>保護者様ともつくる<br>安心できる学習環境</h3>
              <p>授業だけで終わらせず、進捗や家庭学習のポイントを共有します。保護者様だけのご相談からでも、状況を丁寧に整理します。</p>
            </article>
          </div>
          <div class="ks-growth-cta-row">
            <a href="#contact" class="ks-growth-cta">お子様に合う進め方を相談する <span>→</span></a>
          </div>
        </div>
      `,
    );

  const createDirectContractValue = () =>
    section(
      "direct-contract",
      "ks-growth-section ks-direct-contract",
      `
        <div class="ks-growth-container">
          <div class="ks-direct-contract-lead ks-direct-contract-lead--center">
            <p class="ks-eyebrow">DIRECT PARTNERSHIP</p>
            <h2>プロ家庭教師と<br>個人契約するメリット</h2>
            <p>ご相談から授業、振り返りまで。お子様の変化を一番近くで見ている講師本人が、責任を持って直接お応えします。</p>
            <p class="ks-direct-contract-note">最初は保護者様だけのご相談でも構いません。無理なご契約を前提とせず、相性と方針をご確認いただくことを大切にしています。</p>
          </div>
          <div class="ks-value-list ks-value-list--three" role="list">
            <article class="ks-value-item" role="listitem">
              <span class="ks-value-icon">01</span>
              <div><h3>相談から指導まで、情報が途切れない</h3><p>状況を何度も説明し直す必要がありません。学習の経緯を把握する担当講師が、必要な調整をすぐに行います。</p></div>
            </article>
            <article class="ks-value-item" role="listitem">
              <span class="ks-value-icon">02</span>
              <div><h3>一人ひとりに合わせて、柔軟に組み立てる</h3><p>学習量、教材、授業形式、カメラの有無、受験時期まで。お子様の状態に合わせた進め方を一緒に選びます。</p></div>
            </article>
            <article class="ks-value-item" role="listitem">
              <span class="ks-value-icon">03</span>
              <div><h3>費用を、指導そのものに集中できる</h3><p>入会金・仲介手数料・管理費などはいただきません。必要な支援を、指導の時間と質に集中させます。</p></div>
            </article>
          </div>
          <aside class="ks-direct-comparison-bridge" aria-label="料金と契約形態の比較案内">
            <div>
              <p class="ks-comparison-bridge-kicker">CONTRACT COMPARISON GUIDE</p>
              <h3>料金だけでなく、<br>契約の仕組みも比べてください。</h3>
              <p>大手予備校・個別指導塾、学生家庭教師、センター経由のプロ家庭教師と比較し、費用・担当体制・相談のつながりを分かりやすく整理しています。</p>
            </div>
            <a href="${COMPARISON_GUIDE_URL}" class="ks-growth-cta ks-growth-cta--comparison">4つの契約形態を詳しく比較する <span>→</span></a>
          </aside>
        </div>
      `,
    );

  const createTutorComparison = () =>
    section(
      "tutor-comparison",
      "ks-growth-section ks-tutor-comparison",
      `
        <div class="ks-growth-container">
          <div class="ks-growth-heading ks-growth-heading--center">
            <p class="ks-eyebrow">HOW TO CHOOSE A TUTOR</p>
            <h2>家庭教師選びで、<br>本当に比べるべきこと</h2>
            <p>どの選択肢にも良さがあります。だからこそ、英検・文系受験で大切な「専門性」「長期の戦略」「担当の継続性」「保護者との連携」を軸に、納得できる選び方を考えます。</p>
          </div>

          <div class="ks-comparison-intro">
            <div class="ks-comparison-intro-badge">英検・文系受験<br>を重視するご家庭へ</div>
            <p><strong>検定対策と受験対策を別々にせず、今の学習状況から志望校まで一人の担当と組み立てたい。</strong>そのようなご家庭には、鈴木雄太の直接指導が特に適しています。</p>
          </div>

          <div class="ks-comparison-scroll" role="region" aria-label="家庭教師の選択肢比較表" tabindex="0">
            <table class="ks-comparison-table">
              <thead>
                <tr>
                  <th scope="col">比べるポイント</th>
                  <th scope="col">学生アルバイト講師</th>
                  <th scope="col">一般の社会人講師</th>
                  <th scope="col">家庭教師センター経由の<br>プロ家庭教師</th>
                  <th scope="col" class="is-recommended">鈴木雄太の<br>直接指導</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">向いているご家庭</th>
                  <td>年齢の近い先輩として、日々の学習習慣や質問対応を重視したい</td>
                  <td>特定教科の補習や、生活に合わせた継続指導を相談したい</td>
                  <td>窓口で条件を伝え、複数候補から講師を紹介してほしい</td>
                  <td class="is-recommended"><strong>英検・文系受験を軸に、学習・進路・ご家庭の不安を一体で相談したい</strong></td>
                </tr>
                <tr>
                  <th scope="row">英検・文系受験の専門性</th>
                  <td>講師の経験・得意分野によって異なる</td>
                  <td>経験・専門領域に幅がある</td>
                  <td>紹介される講師の専門領域を事前確認</td>
                  <td class="is-recommended"><strong>英検5級〜準1級、英語・国語・社会の受験対策を横断して相談可能</strong></td>
                </tr>
                <tr>
                  <th scope="row">長期の受験戦略</th>
                  <td>個別の講師により異なる</td>
                  <td>個別の講師により異なる</td>
                  <td>担当講師とセンターの連携方法を確認</td>
                  <td class="is-recommended"><strong>検定・志望校・現在地から逆算して、優先順位を設計</strong></td>
                </tr>
                <tr>
                  <th scope="row">担当の継続性・保護者連携</th>
                  <td>学業や予定により変動する場合がある</td>
                  <td>講師ごとの運用による</td>
                  <td>センターの窓口を介することがある</td>
                  <td class="is-recommended"><strong>相談・授業・振り返りを講師本人が直接担当</strong></td>
                </tr>
                <tr>
                  <th scope="row">費用構造</th>
                  <td>比較的抑えやすい一方、条件は個別に確認</td>
                  <td>経験・地域・形式により異なる</td>
                  <td>紹介・管理などの費用体系はセンターごとに異なる</td>
                  <td class="is-recommended"><strong>入会金・仲介手数料・管理費なし。費用を指導に集中</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="ks-comparison-disclaimer">※ 一般的な比較です。講師・家庭教師センターごとに経験、契約条件、費用体系は異なります。ご家庭の目的に合わせてご確認ください。</p>

          <div class="ks-decision-flow" aria-label="鈴木雄太の直接指導が適しているかを判断する図">
            <p class="ks-decision-flow-label">CHECK POINT</p>
            <h3>このようなご家庭には、<br>鈴木の直接指導が適しています</h3>
            <div class="ks-decision-steps">
              <article><span>01</span><p class="ks-decision-card-copy"><span class="ks-decision-mobile-line">英検・受験・定期テストなどを別々にせず、</span><span class="ks-decision-mobile-line">全てに共通する一貫したアプローチの仕方を</span><span class="ks-decision-mobile-line">一人の専門家に細かく指導してほしい</span></p></article>
              <span class="ks-decision-arrow">→</span>
              <article><span>02</span><p class="ks-decision-card-copy"><span class="ks-decision-mobile-line">英語・国語・社会を含む文系科目の</span><span class="ks-decision-mobile-line">受験や勉強についての悩みを解決し、</span><span class="ks-decision-mobile-line">優先順位をしっかりと整理したい</span></p></article>
              <span class="ks-decision-arrow">→</span>
              <article><span>03</span><p class="ks-decision-card-copy"><span class="ks-decision-mobile-line">不登校・通信制など、個人の状況の変化も</span><span class="ks-decision-mobile-line">踏まえて長く伴走してほしい</span></p></article>
              <span class="ks-decision-arrow">→</span>
              <article class="ks-decision-step--checkin"><span>04</span><p class="ks-decision-card-copy"><span class="ks-decision-mobile-line">定期的に学習状況と最適な進め方を</span><span class="ks-decision-mobile-line">確認してほしい</span></p></article>
            </div>
          </div>
          <div class="ks-growth-cta-row ks-growth-cta-row--comparison"><a href="${COMPARISON_GUIDE_URL}" class="ks-growth-cta ks-growth-cta--comparison">費用・担当体制を詳しく比較する <span>→</span></a><a href="#contact" class="ks-growth-cta ks-growth-cta--outline-light">英検・文系受験の進め方を相談する <span>→</span></a></div>
        </div>
      `,
    );

  const createStoaca = () =>
    section(
      "stoaca",
      "ks-growth-section ks-stoaca",
      `
        <div class="ks-growth-container">
          <div class="ks-stoaca-grid">
            <figure class="ks-stoaca-visual">
              <img src="/stoaca-eiken-course-thumbnail.png" alt="オンライン個別指導 英検対策 5級から準1級まで4技能完全対応のstreet-academy講座" loading="lazy">
            </figure>
            <div class="ks-stoaca-copy">
              <p class="ks-eyebrow">STREET-ACADEMY ONLINE LESSON</p>
              <h2>street-academyでも<br>英検対策講座を開講中</h2>
              <p>過去問を使った完全マンツーマン指導で、今の弱点に合わせた英検対策を行います。英検5級から準1級まで、読む・聞く・書く・話すの4技能に対応します。</p>
              <ul class="ks-check-list">
                <li>オンライン・完全1対1の個別レッスン</li>
                <li>過去問を使った弱点分析と具体的な学習プラン</li>
                <li>不登校・通信制高校・発達特性のあるお子様にも配慮</li>
              </ul>
              <div class="ks-street-academy-courses" aria-label="street-academy 英検対策講座一覧">
                <p>受講したい級を選ぶ</p>
                <div>${STREET_ACADEMY_EIKEN_COURSES.map((course) => `<a ${openExternal(course.url)} class="ks-street-academy-course-link">${course.grade}<span>↗</span></a>`).join("")}</div>
              </div>
              <div class="ks-stoaca-actions">
                <a ${openExternal(STREET_ACADEMY_PROFILE_URL)} class="ks-text-link">street-academyの講師プロフィール・全講座を見る <span>→</span></a>
              </div>
            </div>
          </div>
        </div>
      `,
    );

  const socialCards = SOCIAL_CHANNELS.map((channel) => {
    if (channel.url) {
      return `<a ${openExternal(channel.url)} class="ks-social-card ks-social-card--${channel.tone}"><span>${channel.key}</span><strong>${channel.label}</strong><small>公式アカウントへ</small></a>`;
    }
    return `<div class="ks-social-card ks-social-card--${channel.tone} is-coming-soon" aria-label="${channel.label}は準備中です"><span>${channel.key}</span><strong>${channel.label}</strong><small>準備中</small></div>`;
  }).join("");

  const articleMarkup = articleCards
    .map(
      (article) => `
        <article class="ks-article-card">
          <p class="ks-article-meta"><span>${article.category}</span>${article.date}</p>
          <h3>${article.title}</h3>
          <p>${article.excerpt}</p>
          <a ${contentLink(article.url)} class="ks-text-link">記事を読む <span>→</span></a>
        </article>
      `,
    )
    .join("");

  const createBlog = () =>
    section(
      "blog",
      "ks-growth-section ks-blog",
      `
        <div class="ks-growth-container">
          <div class="ks-growth-heading">
            <p class="ks-eyebrow">EDUCATION JOURNAL</p>
            <h2>英検・受験・学習法を<br>わかりやすく発信します</h2>
            <p>英検対策、受験勉強、学習習慣、参考書選びなど、保護者様と生徒様が「次に何をすればよいか」を整理できる教育コラムを定期的に発信します。</p>
          </div>
          <div class="ks-blog-layout">
            <div class="ks-article-grid">${articleMarkup}</div>
            <aside class="ks-social-hub">
              <p class="ks-social-hub-label">FOLLOW &amp; LEARN</p>
              <h3>新着の教育情報を<br>見逃さないために</h3>
              <p>ブログの更新を起点に、LINE・X・Instagram・YouTubeでも学習のヒントや講座情報をお届けする予定です。</p>
              <div class="ks-social-grid">${socialCards}</div>
              <a href="${BLOG_HOME_URL}" class="ks-growth-cta ks-growth-cta--outline">教育コラム一覧を見る <span>→</span></a>
            </aside>
          </div>
          <div class="ks-content-topics" aria-label="今後発信するテーマ">
            <span>英検対策</span><span>受験戦略</span><span>不登校・通信制</span><span>学習法</span><span>参考書レビュー</span><span>保護者向け学習相談</span>
          </div>
          <section class="ks-specialist-blogs" id="specialist-blogs" aria-labelledby="specialist-blogs-title">
            <div class="ks-specialist-blogs-heading"><p class="ks-eyebrow">FOUR SPECIALIST JOURNALS</p><h3 id="specialist-blogs-title">専門テーマ別ブログ</h3><p>目的に合った専門ブログで、より詳しい学習情報をご覧いただけます。</p></div>
            <div class="ks-specialist-blogs-grid">
              ${SPECIALIST_BLOGS.map((blog) => `<a class="ks-specialist-blog-card ks-specialist-blog-card--${blog.tone}" href="${blog.url}"><span>${blog.focus}</span><strong>${blog.name}</strong><b aria-hidden="true">記事を読む →</b></a>`).join("")}
            </div>
          </section>
          <style>
            .ks-specialist-blogs{margin:34px 0 0;padding:clamp(20px,3vw,30px);border-radius:20px;background:#f2f6f8}
            .ks-specialist-blogs-heading{text-align:center;margin:0 auto 20px;max-width:650px}
            .ks-specialist-blogs-heading h3{margin:4px 0 8px;font-size:clamp(1.35rem,2.5vw,1.8rem);color:#183c56}
            .ks-specialist-blogs-heading p:last-child{margin:0;color:#526b7d}
            .ks-specialist-blogs-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
            .ks-specialist-blog-card{display:flex;flex-direction:column;justify-content:space-between;gap:12px;min-width:0;min-height:145px;padding:17px;border:1px solid #d9e4ea;border-top:4px solid var(--blog-accent);border-radius:14px;background:#fff;text-decoration:none;transition:transform .18s ease,box-shadow .18s ease}
            .ks-specialist-blog-card:hover{transform:translateY(-2px);box-shadow:0 8px 22px #16384b14}
            .ks-specialist-blog-card span{font-size:.78rem;line-height:1.55;color:#526b7d}
            .ks-specialist-blog-card strong{font-size:1rem;line-height:1.5;color:#193b54}
            .ks-specialist-blog-card b{font-size:.82rem;color:var(--blog-accent)}
            .ks-specialist-blog-card--eiken{--blog-accent:#167c72}.ks-specialist-blog-card--gyakuten{--blog-accent:#315c91}.ks-specialist-blog-card--bansou{--blog-accent:#a56a37}.ks-specialist-blog-card--retry{--blog-accent:#76538f}
            @media(max-width:800px){.ks-specialist-blogs-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
            @media(max-width:480px){.ks-specialist-blogs-grid{grid-template-columns:1fr}.ks-specialist-blog-card{min-height:112px}}
          </style>
        </div>
      `,
    );

  const insertAfter = (reference, element) => {
    if (reference?.parentNode)
      reference.parentNode.insertBefore(element, reference.nextSibling);
  };

  const addHeaderLinks = () => {
    const entries = [
      { href: COMPARISON_GUIDE_URL, label: "料金・比較", className: "ks-header-comparison-link" },
      { href: "#reasons", label: "選ばれる理由" },
      { href: "#stoaca", label: "講座・SNS" },
      { href: "/blog/", label: "総合コラム" },
      { href: "/#specialist-blogs", label: "専門ブログ" },
    ];
    const faqLinks = document.querySelectorAll('nav a[href="#faq"]');
    faqLinks.forEach((faqLink) => {
      const parent = faqLink.parentElement;
      if (!parent || parent.querySelector(".ks-header-growth-link")) return;
      entries.forEach((entry) => {
        const link = document.createElement("a");
        link.href = entry.href;
        link.className = `ks-header-growth-link${entry.className ? ` ${entry.className}` : ""}`;
        link.textContent = entry.label;
        parent.insertBefore(link, faqLink);
      });
    });
  };

  const addHeroComparisonGuide = () => {
    if (document.querySelector(".ks-hero-comparison-wrap")) return;
    const contactCta = document.querySelector('main > section:first-child a[href="#contact"]');
    const actionRow = contactCta?.parentElement;
    if (!actionRow) return;

    const wrap = document.createElement("div");
    wrap.className = "ks-hero-comparison-wrap";
    wrap.innerHTML = `<a href="${COMPARISON_GUIDE_URL}" class="ks-hero-comparison-cta"><span class="ks-hero-comparison-kicker">CONTRACT COMPARISON</span><strong>料金・担当体制を比較して選ぶ</strong><span class="ks-hero-comparison-arrow" aria-hidden="true">→</span></a>`;
    actionRow.insertAdjacentElement("afterend", wrap);
  };

  const updatePricingComparisonLink = () => {
    const legacyLinks = document.querySelectorAll('a[href="https://prokatekyo-lesson-fee.manus.space/"]');
    legacyLinks.forEach((link) => {
      link.href = COMPARISON_GUIDE_URL;
      link.removeAttribute("target");
      link.removeAttribute("rel");
      link.classList.add("ks-pricing-comparison-link");
      link.innerHTML = `<span class="ks-pricing-comparison-icon" aria-hidden="true">⇄</span><span>4つの契約形態を比較する</span><span class="ks-pricing-comparison-arrow" aria-hidden="true">→</span>`;
      const note = link.parentElement?.querySelector("p");
      if (note) note.textContent = "料金だけでなく、担当体制や相談のつながりも比較できます。";
    });
  };

  const buildGrowthSections = () => {
    if (window.location.pathname !== "/") return;
    addHeroComparisonGuide();
    updatePricingComparisonLink();
    if (document.getElementById("reasons")) return;
    const teacherVideo = document.getElementById("teacher-video");
    const results = document.getElementById("results");
    const howWeTeach = document.getElementById("how-we-teach");
    const why = document.getElementById("why");

    if (!teacherVideo || !results || !howWeTeach || !why) return;

    insertAfter(teacherVideo, createReasons());
    const reasons = document.getElementById("reasons");
    insertAfter(reasons, createDirectContractValue());
    const directContract = document.getElementById("direct-contract");
    insertAfter(directContract, createTutorComparison());
    insertAfter(results, createStoaca());
    insertAfter(howWeTeach, createBlog());
    addHeaderLinks();

    // The sections are injected after the application mounts. Re-apply a URL
    // hash once so shared links and mobile navigation land on the new section.
    const targetId = window.location.hash.slice(1);
    const target = targetId && document.getElementById(targetId);
    if (target) {
      window.setTimeout(() => target.scrollIntoView({ block: "start" }), 80);
    }
  };

  const start = () => {
    buildGrowthSections();
    const root = document.getElementById("root");
    if (root) {
      const observer = new MutationObserver(() => buildGrowthSections());
      observer.observe(root, { childList: true, subtree: true });
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
