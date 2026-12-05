'use strict';

// The résumé: a plain, printable CV for people in a hurry. It opens from the "Hire me" button on the
// bar, the launcher, `resume` in a terminal, or straight away from a link ending in #resume
// (#resume-ja opens it in Japanese). The EN / 日本語 switch in its toolbar redraws the whole window,
// and "Download PDF" hands out the PDF in the language on screen.
// RESUME matches cv/Manish-Karki-CV.tex and RESUME_JA matches cv/Manish-Karki-CV-ja.tex; change
// them together. The phone number is deliberately left out.

const RESUME = {
    lang: 'en',
    labels: {
        summary: 'Summary', experience: 'Experience', projects: 'Projects', skills: 'Skills',
        education: 'Education', certifications: 'Certifications',
        pdf: 'Download PDF', mail: 'Email me', copy: 'Copy email', copied: 'Email copied', email: 'Email',
        windowTitle: 'Manish Karki — Résumé', printTitle: 'Manish Karki - CV',
        mailSubject: 'Hello from your portfolio',
    },
    name: 'Manish Karki',
    alias: 'Neox',
    title: 'DevSecOps Engineer',
    location: 'Kathmandu, Nepal · open to remote',
    email: 'mnshchtri@gmail.com',
    links: [
        ['GitHub', 'https://github.com/mnshchtri'],
        ['LinkedIn', 'https://www.linkedin.com/in/manish-karki-959107171/'],
        ['Website', 'https://manishkarki7.com.np'],
        ['Medium', 'https://medium.com/@neox.exploit'],
    ],
    summary: 'DevSecOps Engineer who runs and secures bare-metal, fintech-grade production infrastructure: self-hosted Kubernetes, Jenkins CI/CD, HAProxy and Nginx load balancing, PostgreSQL and Zero Trust controls. Came up through offensive security (penetration testing, vulnerability assessment, red-team simulation), so systems get built the way an attacker would test them. Automates with Go, Python and Bash; creator of InfraEye, an open-source observability platform.',
    experience: [
        {
            role: 'DevSecOps Engineer', org: 'Citytech', when: 'May 2026 – Present', where: 'Kathmandu',
            points: [
                'Operate and harden bare-metal infrastructure for a banking/fintech production system, owning provisioning, hardening and lifecycle management without managed cloud services.',
                'Deploy and run microservices on self-hosted Kubernetes; build and maintain Jenkins CI/CD pipelines for build, test and release.',
                'Eliminated recurring deployment downtime on the bank’s live services by designing a rolling-deployment strategy behind HAProxy and Nginx with health-check-gated cutover, achieving near-zero-downtime releases.',
                'Administer PostgreSQL behind the microservices, keeping data available through every deployment cycle.',
                'Introduced Zero Trust controls: least-privilege access, network segmentation and service-level authentication.',
            ],
        },
        {
            role: 'Offensive Security Intern', org: 'InRED Labs', when: 'Jul 2025 – Oct 2025', where: 'Kamal Pokhari, Kathmandu',
            points: [
                'Performed vulnerability assessments and penetration tests on internal web applications and network infrastructure, from recon and enumeration through exploitation and post-exploitation (Nmap, Burp Suite, Metasploit).',
                'Reported findings with CVE references and remediation guidance; automated recon and reporting in Python and Bash.',
                'Ran realistic attack simulations with the blue team, mapped to MITRE ATT&CK, including privilege-escalation testing.',
            ],
        },
        {
            role: 'IT Support and SOP Reviewer', org: 'Uni Express', when: 'Feb 2023 – Dec 2024', where: 'Putalisadak, Kathmandu',
            points: ['Managed IT infrastructure and endpoint protection; reviewed 100+ academic Statements of Purpose.'],
        },
        {
            role: 'IT Technician and SOP Reviewer', org: 'Yes International Education', when: 'Nov 2018 – Feb 2021', where: 'Putalisadak, Kathmandu',
            points: ['Maintained systems and network infrastructure, implemented security protocols, and ran backups and recovery.'],
        },
    ],
    projects: [
        ['InfraEye', 'Agentless infrastructure observability platform (creator & maintainer). Real-time telemetry across bare metal and Kubernetes, a self-healing engine that turns alert rules into automated SSH remediation, AI log analysis over LLM/MCP, OIDC SSO and a native macOS/Linux desktop app shipped via Homebrew. Go, React/TypeScript, PostgreSQL, Redis, Wails.', 'https://github.com/mnshchtri/infra-eye'],
        ['DeployForge', 'Self-hosted deployment platform on Kubernetes: builds each commit with BuildKit, rolls out beside the live version and switches traffic only once healthy; preview deployments, one-click rollback, encrypted secrets, custom domains. (Private.)', null],
        ['TrimurtiSec', 'Python penetration-testing framework with recon, persistence, exploitation and control modes, and markdown reports with CVE mapping.', 'https://github.com/mnshchtri/TrimurtiSec'],
        ['secaudit', 'Read-only security audit for Arch Linux / Omarchy that scores the machine and suggests safe fixes. Now part of OmaPhoenix.', 'https://github.com/mnshchtri/secaudit'],
        ['Wazuh SIEM integration', 'Deployed agents, centralised log collection, alert rules and correlation testing across network hosts.', null],
        ['XSS Security Lab', 'Safe web app to explore reflected, stored and DOM XSS, then fix it with CSP and secure coding.', 'https://github.com/mnshchtri/XssSecurityLab'],
    ],
    skills: [
        ['DevOps & platform', 'Kubernetes (bare metal), Docker, BuildKit, Helm, Jenkins, GitHub Actions, CI/CD, HAProxy, Nginx, Infrastructure as Code, Linux administration'],
        ['Security', 'Penetration testing, vulnerability assessment, Zero Trust, IAM, OWASP Top 10, MITRE ATT&CK, CVE analysis, Wazuh (SIEM), Nessus, Burp Suite, Nmap, Metasploit, Wireshark'],
        ['Cloud & data', 'AWS (security, architecting, operations), PostgreSQL, Redis, SQLite'],
        ['Languages', 'Go, Python, Bash, TypeScript, React, SQL, Java, C++'],
        ['Networking', 'TCP/IP, DNS, VPN, OSPF, firewalls (nftables), packet analysis'],
    ],
    education: [
        ['BSc (Hons) Computer Networking & IT Security', 'Islington College — London Metropolitan University', 'Completed'],
        ['B.E. Electronics & Communication Engineering', 'Sagarmatha Engineering College — Tribhuvan University / IOE', 'Discontinued'],
    ],
    certifications: [
        'AWS Academy: Cloud Security Foundations, Cloud Architecting, Cloud Operations, Cloud Foundations',
        'TCM Security: Practical Ethical Hacking',
        'TryHackMe: SDLC Security, Docker Security, Pre-Security · 30+ TryHackMe / Hack The Box labs; regular CTFs',
    ],
};

// The Japanese résumé (職務経歴書), in the order and wording of cv/Manish-Karki-CV-ja.tex.
const RESUME_JA = {
    lang: 'ja',
    labels: {
        summary: '職務要約', experience: '職務経歴', projects: '開発実績・プロジェクト', skills: '活かせる経験・知識・技術',
        education: '学歴', certifications: '資格・認定',
        pdf: 'PDFをダウンロード', mail: 'メールを送る', copy: 'メールをコピー', copied: 'メールアドレスをコピーしました', email: 'メール',
        windowTitle: 'マニシュ・カルキ — 職務経歴書', printTitle: 'マニシュ・カルキ - 職務経歴書',
        mailSubject: 'ポートフォリオを拝見してご連絡しました',
    },
    name: 'マニシュ・カルキ',
    alias: 'Manish Karki · Neox',
    title: 'DevSecOps エンジニア',
    location: 'ネパール・カトマンズ（リモート勤務可）',
    email: RESUME.email,
    links: RESUME.links,
    summary: 'ベアメタル環境で稼働する金融（フィンテック）グレードの本番インフラの運用とセキュリティ強化を担うDevSecOpsエンジニアです。セルフホストのKubernetes、JenkinsによるCI/CD、HAProxy・Nginxによる負荷分散、PostgreSQL、ゼロトラストによるアクセス制御を担当しています。ペネトレーションテスト、脆弱性診断、レッドチーム演習といったオフェンシブセキュリティの経験を出発点としており、「攻撃者ならどう突くか」という視点でシステムを設計・構築します。Go、Python、Bashによる自動化を得意とし、オープンソースのオブザーバビリティ基盤「InfraEye」の開発者でもあります。',
    experience: [
        {
            role: 'DevSecOps エンジニア', org: 'Citytech', when: '2026年5月～現在', where: 'カトマンズ',
            points: [
                '銀行・フィンテック向け本番システムのベアメタルインフラを運用・堅牢化。マネージドクラウドサービスを使わず、プロビジョニングから堅牢化、ライフサイクル管理までを一貫して担当。',
                'セルフホストのKubernetes上でマイクロサービスをデプロイ・運用。ビルド・テスト・リリースを担うJenkins CI/CDパイプラインを構築・保守。',
                'HAProxyとNginxの背後にヘルスチェック通過後に切り替えるローリングデプロイ方式を設計し、銀行の稼働中サービスで繰り返し発生していたデプロイ時のダウンタイムを解消。ほぼゼロダウンタイムでのリリースを実現。',
                'マイクロサービスを支えるPostgreSQLを管理し、すべてのデプロイサイクルを通じてデータの可用性を維持。',
                '最小権限アクセス、ネットワークセグメンテーション、サービス単位の認証によるゼロトラスト制御を導入。',
            ],
        },
        {
            role: 'オフェンシブセキュリティ インターン', org: 'InRED Labs', when: '2025年7月～2025年10月', where: 'カトマンズ・カマルポカリ',
            points: [
                '社内Webアプリケーションおよびネットワークインフラに対し、偵察・列挙から攻撃、侵入後の活動まで一連の脆弱性診断・ペネトレーションテストを実施（Nmap、Burp Suite、Metasploit）。',
                '検出した脆弱性をCVE番号と対策案を添えて報告。偵察とレポート作成をPythonとBashで自動化。',
                'ブルーチームと連携し、MITRE ATT&CKに沿った実践的な攻撃シミュレーション（権限昇格テストを含む）を実施。',
            ],
        },
        {
            role: 'ITサポート 兼 SOPレビュアー', org: 'Uni Express', when: '2023年2月～2024年12月', where: 'カトマンズ・プタリサダク',
            points: ['ITインフラとエンドポイント保護を管理。留学志望者の志望動機書（Statement of Purpose）を100件以上添削。'],
        },
        {
            role: 'ITテクニシャン 兼 SOPレビュアー', org: 'Yes International Education', when: '2018年11月～2021年2月', where: 'カトマンズ・プタリサダク',
            points: ['システムおよびネットワークインフラの保守、セキュリティ対策の実施、バックアップとリカバリーの運用を担当。'],
        },
    ],
    projects: [
        ['InfraEye', 'エージェントレスのインフラ監視（オブザーバビリティ）基盤（開発者・メンテナー）。ベアメタルとKubernetesを横断したリアルタイムのテレメトリ収集、アラートルールをSSH経由の自動復旧処理に変換するセルフヒーリング機能、LLM／MCPを活用したAIログ解析、OIDCシングルサインオン、Homebrewで配布するmacOS／Linux向けネイティブデスクトップアプリ。Go、React／TypeScript、PostgreSQL、Redis、Wails。', 'https://github.com/mnshchtri/infra-eye'],
        ['DeployForge', 'Kubernetes上のセルフホスト型デプロイ基盤。コミットごとにBuildKitでビルドし、稼働中のバージョンと並行して展開、正常性を確認してからトラフィックを切り替え。プレビュー環境、ワンクリックでのロールバック、シークレットの暗号化、カスタムドメインに対応。（非公開）', null],
        ['TrimurtiSec', '偵察・永続化・攻撃・制御の各モードを備え、CVEに紐づくMarkdownレポートを出力するPython製ペネトレーションテスト用フレームワーク。', 'https://github.com/mnshchtri/TrimurtiSec'],
        ['secaudit', 'Arch Linux／Omarchy向けの読み取り専用セキュリティ監査ツール。マシンをスコア化し、安全な改善策を提示。現在はOmaPhoenixに統合。', 'https://github.com/mnshchtri/secaudit'],
        ['Wazuh SIEM 導入', 'エージェントの導入とログの一元管理を構築し、複数ホストにまたがるアラート・相関ルールを作成・検証。', null],
        ['XSS Security Lab', '反射型・格納型・DOMベースのXSSを安全に体験し、CSPとセキュアコーディングで対策を学べるWebアプリ。', 'https://github.com/mnshchtri/XssSecurityLab'],
    ],
    skills: [
        ['DevOps・プラットフォーム', 'Kubernetes（ベアメタル）、Docker、BuildKit、Helm、Jenkins、GitHub Actions、CI/CD、HAProxy、Nginx、Infrastructure as Code、Linuxサーバー管理'],
        ['セキュリティ', 'ペネトレーションテスト、脆弱性診断、ゼロトラスト、IAM、OWASP Top 10、MITRE ATT&CK、CVE分析、Wazuh（SIEM）、Nessus、Burp Suite、Nmap、Metasploit、Wireshark'],
        ['クラウド・データベース', 'AWS（セキュリティ、アーキテクチャ設計、運用）、PostgreSQL、Redis、SQLite'],
        ['言語', 'Go、Python、Bash、TypeScript、React、SQL、Java、C++'],
        ['ネットワーク', 'TCP/IP、DNS、VPN、OSPF、ファイアウォール（nftables）、パケット解析'],
    ],
    education: [
        ['BSc (Hons) Computer Networking & IT Security（コンピューターネットワーク・ITセキュリティ学士）', 'Islington College（London Metropolitan University）', '卒業'],
        ['B.E. Electronics & Communication Engineering（電子通信工学）', 'Sagarmatha Engineering College（Tribhuvan University／IOE）', '中退'],
    ],
    certifications: [
        'AWS Academy：Cloud Security Foundations、Cloud Architecting、Cloud Operations、Cloud Foundations',
        'TCM Security：Practical Ethical Hacking',
        'TryHackMe：SDLC Security、Docker Security、Pre-Security ・ TryHackMe・Hack The Boxのラボを30以上修了、CTFに継続的に参加',
    ],
};

const RESUMES = { en: RESUME, ja: RESUME_JA };

// The language on screen: last choice in this browser, else the browser's own language.
const RESUME_LANG_KEY = 'nsh_resume_lang';
let resumeLang = (() => {
    const saved = localStorage.getItem(RESUME_LANG_KEY);
    if (saved in RESUMES) return saved;
    return /^ja\b/i.test(navigator.language || '') ? 'ja' : 'en';
})();

function resumeHtml(lang = resumeLang) {
    const r = RESUMES[lang];
    const t = r.labels;
    const link = (url, text = url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>`;
    // English reads "Role — Company"; a 職務経歴書 leads with the company.
    const jobHead = (j) => (lang === 'ja' ? `${esc(j.org)}　${esc(j.role)}` : `${esc(j.role)} — ${esc(j.org)}`);
    return `<article class="cv" lang="${lang}">
        <header class="cv-head">
            <h1>${esc(r.name)} <span class="cv-alias">(${esc(r.alias)})</span></h1>
            <p class="cv-title">${esc(r.title)}</p>
            <p class="cv-contact">${esc(r.location)} · <a href="mailto:${esc(r.email)}">${esc(r.email)}</a><br>${r.links.map(([, url]) => link(url)).join(' · ')}</p>
        </header>
        <section><h2>${esc(t.summary)}</h2><p>${esc(r.summary)}</p></section>
        <section><h2>${esc(t.experience)}</h2>${r.experience.map((j) => `<div class="cv-job">
            <div class="cv-row"><strong>${jobHead(j)}</strong><span>${esc(j.when)} · ${esc(j.where)}</span></div>
            <ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div>`).join('')}</section>
        <section><h2>${esc(t.projects)}</h2>${r.projects.map(([name, text, url]) => `<p class="cv-proj"><strong>${esc(name)}</strong>${url ? ` <span class="cv-url">${link(url)}</span>` : ''}<br>${esc(text)}</p>`).join('')}</section>
        <section><h2>${esc(t.skills)}</h2><dl class="cv-skills">${r.skills.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></section>
        <section class="cv-two"><div><h2>${esc(t.education)}</h2>${r.education.map(([deg, school, status]) => `<p><strong>${esc(deg)}</strong><br>${esc(school)} · ${esc(status)}</p>`).join('')}</div>
            <div><h2>${esc(t.certifications)}</h2><ul>${r.certifications.map((cert) => `<li>${esc(cert)}</li>`).join('')}</ul></div></section>
    </article>`;
}

// "Download PDF" hands out the LaTeX-built PDF in the language on screen rather than a print of this page.
const RESUME_PDF = { en: 'cv/Manish-Karki-CV.pdf', ja: 'cv/Manish-Karki-CV-ja.pdf' };

function downloadResume(lang = resumeLang) {
    const a = document.createElement('a');
    a.href = RESUME_PDF[lang];
    a.download = RESUME_PDF[lang].split('/').pop();
    document.body.appendChild(a);
    a.click();
    a.remove();
}

// Printing copies the CV to a top-level element so the print stylesheet can hide the desktop.
function printResume(lang = resumeLang) {
    let root = document.getElementById('print-root');
    if (!root) {
        root = document.createElement('div');
        root.id = 'print-root';
        document.body.appendChild(root);
    }
    root.innerHTML = resumeHtml(lang);
    const title = document.title;
    // The PDF's default file name comes from the page title.
    document.title = RESUMES[lang].labels.printTitle;
    window.addEventListener('afterprint', () => {
        document.title = title;
        root.innerHTML = '';
    }, { once: true });
    window.print();
}

function resumeApp() {
    let root;
    let win;
    let bar;
    let scroll;

    // Redraws the toolbar labels, the switch and the CV itself in the current language.
    function render() {
        const t = RESUMES[resumeLang].labels;
        root.lang = resumeLang;
        bar.querySelector('[data-act="pdf"]').textContent = t.pdf;
        bar.querySelector('[data-act="mail"]').textContent = t.mail;
        bar.querySelector('[data-act="copy"]').textContent = t.copy;
        for (const b of bar.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', String(b.dataset.lang === resumeLang));
        scroll.innerHTML = resumeHtml();
        scroll.scrollTop = 0;
        if (win) refreshTitle(win);
    }

    function setLang(lang) {
        if (!(lang in RESUMES)) return;
        resumeLang = lang;
        try {
            localStorage.setItem(RESUME_LANG_KEY, lang);
        } catch { /* private mode: the choice just won't stick */ }
        render();
    }

    return {
        cls: 'resume',
        title: () => RESUMES[resumeLang].labels.windowTitle,
        setLang,
        mount(el, w) {
            root = el;
            win = w;
            el.tabIndex = 0;
            el.innerHTML = `<div class="cv-bar">
                <button class="btn cv-primary" data-act="pdf"></button>
                <button class="btn" data-act="mail"></button>
                <button class="btn" data-act="copy"></button>
                <span class="cv-bar-gap"></span>
                <div class="cv-lang" role="group" aria-label="Language / 言語">
                    <button class="btn" data-lang="en" lang="en" title="English">EN</button><button class="btn" data-lang="ja" lang="ja" title="日本語">日本語</button>
                </div>
                <button class="btn" data-open="https://www.linkedin.com/in/manish-karki-959107171/">LinkedIn</button>
                <button class="btn" data-open="https://github.com/mnshchtri">GitHub</button>
            </div><div class="cv-scroll"></div>`;
            bar = el.querySelector('.cv-bar');
            scroll = el.querySelector('.cv-scroll');
            render();
            el.addEventListener('click', async (e) => {
                const open = e.target.closest('[data-open]');
                if (open) return void window.open(open.dataset.open, '_blank', 'noopener');
                const lang = e.target.closest('[data-lang]')?.dataset.lang;
                if (lang) return void setLang(lang);
                const act = e.target.closest('[data-act]')?.dataset.act;
                const r = RESUMES[resumeLang];
                if (act === 'pdf') downloadResume();
                if (act === 'mail') location.href = `mailto:${r.email}?subject=${encodeURIComponent(r.labels.mailSubject)}`;
                if (act === 'copy') {
                    try {
                        await navigator.clipboard.writeText(r.email);
                        notify(r.labels.copied, r.email, 3000);
                    } catch {
                        notify(r.labels.email, r.email, 6000);
                    }
                }
            });
            el.addEventListener('keydown', (e) => {
                if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') {
                    e.preventDefault();
                    printResume();
                }
            });
        },
        focus() {
            root.focus({ preventScroll: true });
        },
    };
}

function openResume({ fromCommand, maximise, lang } = {}) {
    const existing = wm.windows.find((w) => w.app?.cls === 'resume');
    if (existing) {
        if (lang) existing.app.setLang(lang);
        const show = () => {
            if (existing.ws !== wm.active) switchWorkspace(existing.ws);
            focusWindow(existing);
        };
        // From a terminal command, wait until the command has finished before moving focus.
        if (fromCommand && focusedBusy()) wm.deferred.push(show);
        else show();
        return existing;
    }
    if (lang in RESUMES) resumeLang = lang;
    const win = openApp(resumeApp(), { fromCommand });
    if (win && maximise) toggleFullscreen('max');
    return win;
}

// ---------- bar button, launcher, commands, deep link ----------

barEl.querySelector('.bar-right').insertAdjacentHTML('afterbegin', '<button class="bar-hire" title="Résumé & contact / 職務経歴書">Hire me</button>');
barEl.querySelector('.bar-hire').addEventListener('click', () => openResume());

LAUNCH.splice(1, 0, { name: 'Résumé / CV', hint: 'Hire me', action: () => openResume() });

function cmdResume({ args }) {
    const lang = args.includes('--ja') ? 'ja' : args.includes('--en') ? 'en' : undefined;
    if (args.includes('--print') || args.includes('-p')) return void printResume(lang);
    if (args.includes('--pdf-ja')) return void downloadResume('ja');
    if (args.includes('--pdf')) return void downloadResume(lang);
    openResume({ fromCommand: true, lang });
}

Object.assign(COMMANDS, {
    resume: { group: 'Desktop', usage: 'resume [--en|--ja] [--pdf|--print]', desc: 'open my résumé in English or Japanese (or download the PDF, or print it)', run: cmdResume },
    cv: { group: 'Hidden', usage: 'cv', desc: 'open my résumé', run: cmdResume },
    hire: { group: 'Hidden', usage: 'hire', desc: 'open my résumé', run: cmdResume },
});

// A link ending in #resume (or #cv) skips the boot and opens the résumé, for job applications;
// #resume-ja (or #cv-ja) opens it in Japanese.
const RESUME_LINK = location.hash.match(/^#(?:resume|cv)(-ja)?$/i);
desktopReadyHooks.push(() => {
    if (RESUME_LINK) openResume({ maximise: true, lang: RESUME_LINK[1] ? 'ja' : undefined });
});
