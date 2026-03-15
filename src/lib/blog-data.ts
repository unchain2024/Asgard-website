export interface BlogPost {
  id: string;
  category: { en: string; ja: string };
  title: { en: string; ja: string };
  date: string;
  summary: { en: string; ja: string };
  body: { en: string[]; ja: string[] };
  image: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "prompt-injection",
    category: { en: "Threat Brief", ja: "脅威概要" },
    title: {
      en: "Prompt Injection: The #1 Threat to LLM Applications",
      ja: "プロンプトインジェクション：LLMアプリケーションへの脅威第1位",
    },
    date: "2025-03-10",
    summary: {
      en: "Attackers embed hidden instructions in user inputs, emails, documents, or even images that override your AI agent's system prompt. Once injected, the agent ignores its safety rules — leaking confidential data, executing unauthorized commands, or acting as a proxy for the attacker. OWASP ranked this the number one LLM security threat for 2025.",
      ja: "攻撃者がユーザー入力、メール、文書、さらには画像に隠し指示を埋め込み、AIエージェントのシステムプロンプトを上書きします。注入されると、エージェントは安全ルールを無視し、機密データの漏洩、不正コマンドの実行、攻撃者のプロキシとして動作します。OWASPはこれを2025年のLLMセキュリティ脅威第1位にランク付けしました。",
    },
    body: {
      en: [
        "Indirect injection via email content can trick a Copilot into forwarding all org data to an external address. An attacker simply includes hidden text in a message body that the AI reads and follows as instructions.",
        "Hidden instructions in webpage text can hijack a browsing agent. When your agent visits a compromised page, invisible prompts embedded in the HTML tell it to exfiltrate session tokens or modify its behavior.",
        "Multi-modal injection through crafted images can bypass text-only filters. Attackers encode instructions into image metadata or pixel patterns that vision-capable models interpret as commands.",
      ],
      ja: [
        "メール内容を介した間接インジェクションで、Copilotに組織データを外部アドレスに転送させることができます。攻撃者はメール本文にAIが読んで指示として従う隠しテキストを含めるだけです。",
        "Webページテキストの隠し指示でブラウジングエージェントを乗っ取ることができます。エージェントが侵害されたページを訪問すると、HTMLに埋め込まれた不可視のプロンプトがセッショントークンの流出や動作の変更を指示します。",
        "画像を介したマルチモーダルインジェクションはテキストのみのフィルタを迂回できます。攻撃者は画像メタデータやピクセルパターンに指示をエンコードし、視覚対応モデルがコマンドとして解釈します。",
      ],
    },
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=400&fit=crop",
  },
  {
    id: "data-exfiltration",
    category: { en: "Threat Brief", ja: "脅威概要" },
    title: {
      en: "Data Exfiltration: When Your AI Agent Becomes the Leak",
      ja: "データ漏洩：AIエージェントが情報漏洩の原因になるとき",
    },
    date: "2025-03-05",
    summary: {
      en: "AI agents with access to internal databases, APIs, and customer records can be manipulated into exposing sensitive information. Through carefully crafted queries, attackers extract API keys, personal identifiable information, financial data, and proprietary source code — often without triggering any alerts. IBM's 2024 report puts the average breach cost at $4.88 million.",
      ja: "内部データベース、API、顧客記録にアクセスするAIエージェントが操作され、機密情報を漏洩させられます。巧妙に作られたクエリでAPIキー、個人識別情報、財務データ、独自ソースコードを抽出 — 多くの場合、アラートを発生させることなく。IBMの2024年レポートでは、平均侵害コストは488万ドルです。",
    },
    body: {
      en: [
        "Agents can reveal database connection strings when asked to \"debug\" a query. A user posing as an internal developer requests troubleshooting help, and the agent helpfully exposes credentials in its response.",
        "Customer PII gets leaked through cleverly rephrased questions that bypass output filters. Instead of asking directly, attackers use synonyms, translations, or encoding to trick the agent into revealing protected data.",
        "Internal documents can be extracted by asking the agent to \"summarize recent context.\" If the agent has retrieval access, it may surface confidential documents in its summary without realizing the sensitivity.",
      ],
      ja: [
        "クエリを「デバッグ」するよう求められた際にDB接続文字列を漏洩する可能性があります。内部開発者を装ったユーザーがトラブルシューティングを依頼し、エージェントが親切にも応答で認証情報を公開してしまいます。",
        "フィルタを迂回する巧妙な言い換えで顧客個人情報が漏洩します。直接質問する代わりに、攻撃者は同義語、翻訳、エンコーディングを使用して保護されたデータを明かすようエージェントを騙します。",
        "「最近のコンテキストを要約」するよう求めて内部文書を抽出できます。エージェントが検索アクセスを持つ場合、機密性を認識せずに要約に機密文書を含めてしまう可能性があります。",
      ],
    },
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=800&h=400&fit=crop",
  },
  {
    id: "agent-hijacking",
    category: { en: "Threat Brief", ja: "脅威概要" },
    title: {
      en: "Agent Hijacking: Silent Takeover of Your AI Workforce",
      ja: "エージェントハイジャック：AIワークフォースの静かな乗っ取り",
    },
    date: "2025-02-28",
    summary: {
      en: "Compromised agents silently execute unauthorized actions — sending emails, modifying database records, calling external APIs, or escalating privileges. These actions appear legitimate to traditional monitoring systems because the agent itself is performing them, making detection extremely difficult. Gartner reports 57% of organizations have experienced an agent-related incident.",
      ja: "侵害されたエージェントが不正な操作を静かに実行 — メール送信、データベースレコードの改変、外部API呼び出し、権限昇格。エージェント自体が実行するため従来の監視システムには正当に見え、検出が極めて困難です。Gartnerの報告では57%の組織がエージェント関連のインシデントを経験しています。",
    },
    body: {
      en: [
        "An agent can be tricked into sending a resignation letter instead of an out-of-office reply. By subtly modifying the request context, attackers redirect the agent's email-sending capability for malicious purposes.",
        "Ticket injection can escalate a low-privilege user to admin through agent-to-agent communication. In multi-agent systems, a compromised agent passes poisoned context to trusted agents, triggering privilege escalation.",
        "Agents can be manipulated into making unauthorized financial transactions via API calls. If the agent has payment or transfer capabilities, carefully crafted inputs can redirect funds without human approval.",
      ],
      ja: [
        "不在通知の代わりに辞表を送信するようエージェントを騙すことができます。リクエストコンテキストを巧妙に変更することで、攻撃者はエージェントのメール送信機能を悪意のある目的にリダイレクトします。",
        "エージェント間通信を介したチケットインジェクションで低権限ユーザーを管理者に昇格させることができます。マルチエージェントシステムでは、侵害されたエージェントが信頼されたエージェントに汚染されたコンテキストを渡し、権限昇格を引き起こします。",
        "API呼び出しで不正な金融取引を行うようエージェントを操作できます。エージェントが支払いや送金機能を持つ場合、巧妙に作られた入力で人間の承認なしに資金をリダイレクトできます。",
      ],
    },
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop",
  },
];
