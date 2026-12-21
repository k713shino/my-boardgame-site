import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "@/components/tool-guide/ToolGuide.module.css";
import { GuideToc } from "@/components/tool-guide/GuideToc";
import { hairColoristTutorials } from "@/data/hairColoristTutorials";

const VERSION = "正式版 v1.0.0";
const TITLE = "カラリスト | Hair Colorist 説明書";
const DESCRIPTION = "髪の色を、3Dで見ながら染める。Unity エディタ拡張「カラリスト」正式版 v1.0.0 の導入・配色・グラデーション・発光・書き出しの使い方。";
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/vrchat/hair-colorist" },
  openGraph: {
    title: TITLE, description: DESCRIPTION, url: "/vrchat/hair-colorist",
    images: [{ url: "/images/vrchat/hair-colorist/ogp-yellow.png", width: 1448, height: 2048, alt: "黄色い背景にカラリストのロゴと髪色の作例を並べた紹介画像" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/vrchat/hair-colorist/ogp-yellow.png"] },
};

const TOC = [
  { title: "はじめる前に", links: [["start", "動作環境"], ["install", "導入・開き方"], ["screen", "画面の見方"]] },
  { title: "色を作る", links: [["tutorial-start", "チュートリアルの始め方"], ["tutorials", "4つの動画"], ["hair", "① 髪を選ぶ"], ["color", "② 色を決める・重ねる"], ["eyebrows", "応用：眉毛を染める"], ["glow", "③ 光る・動く"], ["ears", "④ ケモ耳・しっぽ"], ["export", "⑤ 書き出す"], ["resume-edit", "書き出した髪を続きから編集"]] },
  { title: "困ったとき・その他", links: [["faq", "確認する順番・よくある質問"], ["cleanup", "書き出したファイルの片付け"], ["updates", "バージョン・更新履歴"], ["contact", "利用条件・お問い合わせ"]] },
];
const FLOW = [
  { id: "hair", no: "01", title: "髪を選ぶ", text: "前髪も、横髪も、まとめて。", color: "tone1" },
  { id: "color", no: "02", title: "色を決める・重ねる", text: "お手本・1色・配色提案から。", color: "tone2" },
  { id: "glow", no: "03", title: "光る・動く", text: "毛束が光る。毛先へ流れる。", color: "tone3" },
  { id: "ears", no: "04", title: "ケモ耳・しっぽ", text: "髪とおそろいの色に。", color: "tone4" },
  { id: "export", no: "05", title: "書き出す", text: "PNG とマテリアルの複製。", color: "tone5" },
];

function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return <section id={id} className={styles.section}>
    <p className={styles.eyebrow}>{label}</p><h2>{title}</h2>{children}
  </section>;
}
function Steps({ items }: { items: ReactNode[] }) {
  return <ol className={styles.steps}>{items.map((item, i) => <li key={i}><span aria-hidden="true">{i + 1}</span><div>{item}</div></li>)}</ol>;
}
function Note({ children }: { children: ReactNode }) {
  return <aside className={styles.note}>{children}</aside>;
}
function Checkpoint({ children }: { children: ReactNode }) {
  return <div className={styles.checkpoint}><strong>ここまでできたら</strong><p>{children}</p></div>;
}
function Shot({ name, alt, caption }: { name: string; alt: string; caption: string }) {
  return <figure className={styles.shot}><a href={`/images/vrchat/hair-colorist/${name}.png`} target="_blank" rel="noopener noreferrer" aria-label={`${alt}（新しいタブで拡大）`}><Image src={`/images/vrchat/hair-colorist/${name}.png`} alt={alt} width={1240} height={1000} sizes="(max-width: 640px) 90vw, 600px" /></a><figcaption>{caption} <span>画像を押すと拡大 ↗</span></figcaption></figure>;
}

export default function HairColoristPage() {
  return <article className={styles.page}>
    <GuideToc groups={TOC} label="カラリスト説明書の目次" />
    <div className={styles.pageContent}>
    <div className={styles.breadcrumb}><Link href="/vrchat">VRChat</Link><span aria-hidden="true">/</span><span>カラリスト 説明書</span></div>
    <header className={styles.hero}>
      <div className={styles.heroTop}><span className={styles.brand}>ShinoTools</span><span>Unity エディタ拡張 for VRChat アバター</span></div>
      <p className={styles.edition}>USER GUIDE <span>{VERSION}</span></p>
      <h1>カラリスト<span>Hair Colorist</span></h1>
      <p className={styles.tagline}>髪の色を、<br /><mark>3Dで見ながら</mark>染める。</p>
      <p className={styles.heroLead}>黒髪から、光って流れる髪まで。<br />いつもの Unity の中で、その場でカラーリング。</p>
      <div className={styles.heroActions}><a href="#install" className={styles.primary}>使いはじめる <span aria-hidden="true">↗</span></a><a href="#guide" className={styles.secondary}>使い方を見る ↓</a></div>
      <div className={styles.heroGallery}>
        <figure><Image src="/images/vrchat/hair-colorist/half.png" alt="左右をピンクとグリーンに染め分けた髪" width={1240} height={1000} sizes="(max-width: 640px) 85vw, 400px" priority /><figcaption>HALF COLOR <span>左右で、違う自分に。</span></figcaption></figure>
        <figure><Image src="/images/vrchat/hair-colorist/glow.png" alt="ピンクとグリーンの髪に水色と紫の発光を重ねた例" width={1240} height={1000} sizes="(max-width: 640px) 85vw, 400px" priority /><figcaption>GLOW & FLOW <span>色に、動きを。</span></figcaption></figure>
      </div>
      <div className={styles.badges}><span>Photoshop 不要</span><span>グラデ・ハーフ・メッシュ</span><span>ケモ耳も同じ色に</span></div>
    </header>

    <div id="guide" className={styles.guideIntro}><p className={styles.eyebrow}>HOW TO COLOR</p><h2>タブを順に進めるだけ。</h2><p>最初は色を変えるだけでも大丈夫。重ねる・発光・ケモ耳は、必要なときに。</p></div>
    <div className={styles.flow}>{FLOW.map(item => <a key={item.id} href={`#${item.id}`} className={`${styles.flowCard} ${styles[item.color]}`}><span>{item.no} <span aria-hidden="true">↗</span></span><strong>{item.title}</strong><p>{item.text}</p></a>)}</div>

    <section id="tutorials" className={styles.tutorials} aria-labelledby="tutorials-title">
      <p className={styles.eyebrow}>VIDEO TUTORIALS</p>
      <h2 id="tutorials-title">作りたい色から、動画で。</h2>
      <p>作りたい髪色に合わせて、4つのチュートリアルから選んでください。</p>
      <div className={styles.videoGrid}>{hairColoristTutorials.map((video, index) => {
        return <article className={styles.videoCard} key={video.id}>
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}?list=PLR7TWY8A23Qc`}
            title={`カラリスト チュートリアル${"①②③④"[index]}${video.title} ― ${video.description}｜VRChat${video.id === "flow" ? "" : " 髪色変更"}`}
            loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
          />
          <div className={styles.videoDescription}><p className={styles.videoDuration}>チュートリアル {index + 1}</p><h3>{video.title}</h3><p>{video.description}</p>{video.id === "flow" && <p className={styles.videoRequirement}>lilToon 対応</p>}</div>
        </article>;
      })}</div>
    </section>

    <div className={styles.manual}>

      <div className={styles.body}>
        <Section id="start" label="BEFORE YOU START" title="はじめに">
          <p>カラリストは、シーン上の3Dの髪を見ながら、髪のテクスチャを染められる Unity エディタ拡張です。元の陰影を活かして、単色からグラデーション、ハーフカラーまで作れます。</p>
          <div className={styles.safe}><strong>安心して、色を試せる。</strong><p>プレビュー中は一時的に表示を差し替えるだけ。元のテクスチャ・マテリアルは変更しません。書き出しも新しいファイルとして保存します。</p></div>
          <h3>動作環境</h3><dl className={styles.specs}><div><dt>Unity</dt><dd>2022.3 / Built-in Render Pipeline</dd></div><div><dt>シェーダー</dt><dd>lilToon / Poiyomi / Standard など、メインテクスチャを持つもの</dd></div><div><dt>光る・動く</dt><dd>lilToon のみ対応</dd></div><div><dt>その他</dt><dd>VRChat SDK・Modular Avatar 不要 / 日本語・English</dd></div></dl>
          <Note>使い始める前に、Unity プロジェクトのバックアップを取ってください。</Note>
        </Section>
        <Section id="install" label="SETUP" title="導入・開き方">
          <Steps items={[
            <>配布されたカラリストの <code>.unitypackage</code> を、Unity の Project ウィンドウへドラッグ＆ドロップします。メニューの <code>Assets → Import Package → Custom Package…</code> からも読み込めます。</>,
            <>インポート画面ですべての項目を選び、<strong>Import</strong> を押します。<code>Assets/ShinoTools/HairColorist</code> と共通部品の <code>Assets/ShinoTools/Common</code> が追加されます。</>,
            <>メニューの <code>Tools → ShinoTools → カラリスト Hair Colorist</code> で開きます。ヒエラルキーで髪を右クリックし、<code>ShinoTools → カラリスト Hair Colorist</code> からも開けます。</>,
          ]} />
          <Note>旧名「Hair Color Studio」v0.1.x から更新する場合は、先に <code>Assets/ShinoTools/HairColorStudio</code> を削除してからインポートしてください。共通の <code>ShinoTools/Common</code> は、ほかの ShinoTools でも使用します。</Note>
        </Section>
        <Section id="screen" label="GET TO KNOW THE WINDOW" title="画面のどこを見ればいい？">
          <p>操作するのはカラリストのウィンドウ、仕上がりを見るのは Unity のシーンビューです。</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["start-v1", "初期画面で「グラデーション」を選びます。", "髪を選ぶ欄の上に4つのコースが並ぶカラリストの初期画面"],
              ["tutorial-v1", "青い枠の案内を読み、緑の枠で髪を指定します。", "グラデーションの手順1で「髪を選ぶ」欄が緑の枠で強調された画面"],
            ].map(([file, caption, alt]) => (
              <figure className={styles.screenGuide} key={file}>
                <a href={`/images/vrchat/hair-colorist/${file}.png`} target="_blank" rel="noopener noreferrer" aria-label={`${alt}を新しいタブで拡大`}>
                  <Image src={`/images/vrchat/hair-colorist/${file}.png`} alt={alt} width={480} height={528} sizes="(max-width: 640px) 90vw, 320px" />
                </a>
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
          <dl className={styles.screenLegend}>
            <div><dt><span>1</span> 操作欄</dt><dd>色、レイヤー、光の設定を変更します。色を重ねる操作も「② 色」にあります。</dd></div>
            <div><dt><span>2</span> チュートリアルの案内</dt><dd>いま行う操作を表示します。案内は操作箇所の近くに移動し、対象の欄が枠で強調されます。</dd></div>
            <div><dt><span>3</span> 3Dプレビュー</dt><dd>変更後の髪を確認します。正面だけでなく、横や後ろからも色の広がりを確かめてください。</dd></div>
          </dl>
        </Section>
        <Section id="tutorial-start" label="FIRST COLOR" title="初めてなら、チュートリアルから。">
          <p>ツール内の案内に沿って、髪の選択から書き出しまで進められます。作りたいものに近いコースを選んでください。</p>
          <Steps items={[
            <>初期画面の<strong>「はじめての方へ：チュートリアル」</strong>から、「グラデーション」「メッシュ」「ハーフカラー」「光る・流れる」のいずれかを選びます。</>,
            <>案内に従って髪を指定し、「1色から」でベース色を作ります。操作が済むとチェックが付き、自動で次に進む手順もあります。</>,
            <>色や位置を調整する手順では、シーンで確認してから<strong>「次へ」</strong>を押します。ケモ耳・しっぽがない場合は「スキップ」で進めます。</>,
            <>最後に「書き出す」を押し、新しいテクスチャとマテリアルで仕上がりを確認します。</>,
          ]} />
          <p className={styles.inlineHelp}>コース選択に戻るには「① 髪」の「メニューを最初に戻す」を押します。選択中の髪が外れ、編集設定は初期化されます。書き出したファイルと差し替えたマテリアルは残ります。</p>
          <p className={styles.inlineHelp}>先に流れを見たい方は <a href="#tutorials">4つのチュートリアル動画</a>へ。機能を自分で選んで使う場合は、下の <a href="#hair">① 髪を選ぶ</a>から進められます。</p>
        </Section>
        <Section id="hair" label="STEP 01 / ① 髪" title="染めたい髪を選ぶ。">
          <Steps items={[
            <>ヒエラルキーで、髪の <code>SkinnedMeshRenderer</code> を持つオブジェクトを選びます。</>,
            <>髪以外と判定された場合は自動で選択されません。対象を確認して「この物を選ぶ」または「この物に切り替える」を押してください。</>,
            <>「髪」欄に対象が入ったことを確認します。同じアバター内で同じテクスチャを使う前髪・横髪・後ろ髪も、まとめて扱います。</>,
            <>色を変えると、シーンの髪にプレビューされます。髪に複数のマテリアルがある場合は、編集する髪の枠を確認してください。</>,
          ]} />
          <Checkpoint>「髪」欄に対象が入り、シーンで編集する髪を確認できれば、② 色へ進めます。</Checkpoint>
          <details className={styles.detail}><summary>lilToon の 2nd / 3rd テクスチャを使っている場合</summary><div><p>「2nd / 3rd テクスチャの扱い」で選べます。</p><ul><li><strong>髪と一緒に変える：</strong>重ねた見た目ごと色を変えます。</li><li><strong>元の色のまま残す：</strong>インナーカラーや飾りの色を保って焼き込みます。</li><li><strong>合成しない：</strong>テクスチャに焼き込まず、マテリアル側に残します。</li></ul></div></details>
        </Section>
        <Section id="color" label="STEP 02 / ② 色" title="色の決め方は、3通り。">
          <p>「② 色」でベースの色を決めます。決めた色は、そのままシーンの髪に反映されます。</p>
          <div className={styles.methods}><div><span>01</span><h3>お手本の髪から</h3><p>なりたい色の髪のオブジェクト・マテリアル・テクスチャを入れ、<strong>「お手本の色にする」</strong>を押します。元の陰影を残したまま自動変換します。</p></div><div><span>02</span><h3 id="single-color">1色から</h3><p>好きな色を1つ選び、仕上がり方針を指定して<strong>「この色にする」</strong>を押します。影からハイライトまで自動で作ります。</p></div><div><span>03</span><h3>配色提案から</h3><p>2〜4色を選び、場所ごとに<strong>「決める / おまかせ」</strong>を指定。提案を適用したあとも、「いまの配色」で1色ずつ直せます。</p></div></div>
          <h3>「1色から」の仕上がりを選ぶ</h3>
          <ul className={styles.featureList}>
            <li><strong>元の髪になじませる</strong><span>元の髪の明るさを活かして染めます。暗い髪は暗めに、明るい髪は明るめに仕上がり、元の髪になじみやすくなります。</span></li>
            <li><strong>指定した色にする</strong><span>元の髪が暗くても明るくても、髪の大部分を選んだ色そのものに近づけます。影とハイライトは残します。</span></li>
          </ul>
          <p>使いたい方針を選んでから「この色にする」を押し、シーンで仕上がりを確認してください。</p>
          <div className={styles.palette}><span className={styles.swatchPink}>根元<br />決める</span><span className={styles.swatchPurple}>中間<br />おまかせ</span><span className={styles.swatchBlue}>毛先<br />決める</span><p>好きな色を決めて、<br /><strong>あとは、おまかせでも。</strong></p></div>
          <Checkpoint>選んだ色がシーンの髪に反映されていることを確認します。ここで仕上がりが決まれば、そのまま <a href="#export">⑤ 書き出し</a>へ進めます。</Checkpoint>
          <h3>同じタブで、色を重ねる</h3><p>「重ねる」からレイヤーを追加します。複数のレイヤーを重ねて仕上げられます。</p>
          <ul className={styles.featureList}><li><strong>グラデーション</strong><span>「毛束ごと」で根元から毛先へ。「髪全体の高さ」で上から下へ。</span></li><li><strong>メッシュ</strong><span>「シーンで毛束を選ぶ」を押し、シーンで毛束をクリック。再クリックで解除、Esc で選択を終了します。</span></li><li><strong>ハーフカラー</strong><span>「＋ ハーフ」で片側だけ別の色に。左右・境目の位置・ぼかしを調整できます。左右はアバター本人から見た向きです。</span></li><li><strong>ブリーチ</strong><span>選んだ範囲を脱色して明るくし、色を乗せられます。</span></li></ul>
          <Shot name="half" alt="ピンクとグリーンに左右を染め分けた髪の背面" caption="ハーフカラーの作例。シーンで後ろ姿も確認しながら調整できます。" />
          <details className={styles.detail}><summary>色の段階・明るさを細かく調整する</summary><div><p>「細かく調整（色の段階・明るさ・色合い）」を開きます。色の段階は左が影、右がハイライト。最大8個のストップで色と位置を指定できます。</p><p>色相・彩度・明るさ・コントラスト・ガンマも調整できます。自動変換で好みの色にならない場合は、ここで仕上げてください。</p></div></details>
        </Section>
        <Section id="eyebrows" label="応用テクニック" title="眉毛も、髪とおそろいに。">
          <p>「＋ メッシュ」を使うと、眉毛も染められます。髪色に合わせると、顔まわりに統一感が出ます。</p>
          <Steps items={[
            <>Unity のヒエラルキーで、アバターの<strong>「顔」</strong>を選びます。</>,
            <>カラリストの<strong>「② 色」</strong>で<strong>「＋ メッシュ」</strong>を押し、シーン上で眉毛をクリックします。</>,
            <>好きな色を選びます。髪と眉を見比べながら、色味を調整してみてください。</>,
          ]} />
          <Note>この使い方を発見してくれた、あさひさん（<a href="https://x.com/4sahi_gg" target="_blank" rel="noopener noreferrer">@4sahi_gg</a>）、ありがとうございます！</Note>
        </Section>
        <Section id="glow" label="STEP 03 / ③ 光る・動く" title="色に、動きを。">
          <p>lilToon の発光を使って、髪に最大2つの効果を追加できます。シーンで動きを確かめながら調整します。</p>
          <ul className={styles.featureList}><li><strong>光る</strong><span>選んだ毛束を光らせます。点滅も設定できます。</span></li><li><strong>色が変わる</strong><span>時間とともに、色が移り変わります。</span></li><li><strong>毛先へ流れる</strong><span>根元から毛先へ、色が流れます。</span></li></ul>
          <Shot name="glow" alt="ハーフカラーに発光を重ね、毛先が明るく光った髪" caption="発光の作例（静止画）。動きは Unity のシーン上で確認できます。" />
          <Note><strong>lilToon 専用の機能です。</strong>効果を残して書き出すには、⑤ 書き出しの「マテリアルを複製して差し替える」をオンにしてください。VRChat で光や動きを表示するには、PNG に加えてマテリアルの設定も必要です。</Note>
        </Section>
        <Section id="ears" label="STEP 04 / ④ ケモ耳" title="耳も、しっぽも、おそろいに。">
          <Steps items={[
            <>「同じアバターから探す」を押します。見つからない場合は「追加」欄に、ケモ耳・しっぽの <code>Renderer</code> を入れます。</>,
            <>髪の色に自動で合うことを確認します。ハーフカラーなら、左右の耳がそれぞれの側の髪色に合います。</>,
            <>耳の内側などを変えたくないときは、「範囲 → 選んだ部分」にして、変えたい毛の部分だけをシーンでクリックします。</>,
          ]} /><p>本体メッシュに耳が入っている場合は、本体の Renderer を追加し、耳だけを範囲選択してください。中央のしっぽなどは、どちらの側の髪色に合わせるか選べます。</p>
        </Section>
        <Section id="export" label="STEP 05 / ⑤ 書き出し" title="できた色を、持ち出そう。">
          <Steps items={[
            <>「マテリアルを複製して差し替える」をオンにすると、新しいテクスチャを使うマテリアルの複製を作り、髪に割り当てます。光る・動くを使う場合はオンにしてください。</>,
            <><strong>「前回の書き出しに上書きする」は初期設定でオンです。</strong>前回の画像やマテリアルを別に残したい場合は、オフにしてください。</>,
            <>「書き出す」を押します。ケモ耳・しっぽや発光の設定も一緒に書き出します。</>,
            <>元テクスチャと同じフォルダに、元画像と同じ解像度の <code>元の名前_HairColor.png</code> が保存されます。複製したマテリアルで見た目を確認してください。</>,
          ]} /><Checkpoint>Project ウィンドウに新しい PNG があり、複製したマテリアルが髪に割り当てられていることを確認します。発光を使った場合は、書き出し後も光と動きが残っているか確かめてください。</Checkpoint><Note>元のテクスチャとマテリアルはそのまま残ります。マテリアルの差し替えは <code>Ctrl + Z</code> で戻せます。</Note>
          <h3 id="resume-edit">書き出した髪を、続きから編集する（v0.8.1〜）</h3>
          <p>v0.8.1 から、書き出した PNG に元のテクスチャ・元のマテリアル・書き出し時の設定を記録します。色、重ねたレイヤー、選んだ毛束、光る・動く、ケモ耳の設定が対象です。</p>
          <Steps items={[
            <>v0.8.1 以降で書き出した髪を、もう一度カラリストで選びます。</>,
            <>記録した元のテクスチャと設定から、書き出し時の状態を作り直してプレビューします。そのまま色やレイヤーの続きを編集できます。</>,
            <>編集が終わったら、もう一度「書き出す」を押します。毎回、元のテクスチャから作るので、書き出しを繰り返すことによる色や陰影の劣化を防げます。</>,
          ]} />
          <p>複製したマテリアルにも元のマテリアルを記録するため、あとから「すべて初期状態に戻す」でマテリアルまで戻せます。2回目以降も、マテリアル名に <code>_HairColor</code> が重なって増えることはありません。</p>
          <Note><strong>v0.8.0 以前に書き出した髪について</strong><p>復元用の記録がないため、以前の設定を完全には戻せません。今の見た目を保ったまま編集を始め、画面にお知らせを表示します。一度書き出し直せば、次回からはその時点の状態を引き継いで編集できます。</p></Note>
        </Section>
        <Section id="cleanup" label="CLEANUP" title="書き出したファイルを、片付ける。">
          <p>「⑤ 書き出し」の「書き出したファイルの片付け」から、不要になったテクスチャやマテリアルを探せます。発光・動きに使う画像や、前の版で書き出したファイルも対象です。</p>
          <Steps items={[
            <>探す範囲を「この髪とケモ耳」または「プロジェクト全体」から選びます。「この髪とケモ耳」を使う場合は、先に髪のオブジェクトを指定します。</>,
            <>「書き出したファイルを探す」を押し、テクスチャとマテリアルの一覧を確認します。</>,
            <>片付けたいものだけを選びます。ほかで使っているものは初期状態で選択しません。「使っていないものだけ」や「選択を外す」も使えます。</>,
            <>「この髪とケモ耳」では「片付けた後、設定も初期状態に戻す」が最初からオンです。編集設定を残す場合はオフにしてください。</>,
            <>「選んだものをゴミ箱に移す」を押し、確認画面に出る使用箇所や影響を確認してから実行します。</>,
          ]} />
          <p>シーンで使っているマテリアルは、元のマテリアルに戻してからファイルをゴミ箱に移します。ゴミ箱に移したファイルは、OS のゴミ箱から戻せます。</p>
          <Note>元のマテリアルが見つからないもの、残すマテリアルが参照している画像、シーンに置いていないプレハブで使うものは、参照が外れる場合があります。確認画面と使用先を見て、残したいファイルの選択を外してください。Ctrl + Z で戻せるのはシーンのマテリアルの差し替えです。ファイルは OS のゴミ箱から復元します。</Note>
        </Section>
        <Section id="faq" label="HELP" title="困ったときは。">
          <h3>まずは、この順番で確認</h3>
          <Steps items={[
            <>「① 髪」の対象が、編集したい髪になっているか確認します。複数のマテリアルがある髪では、選んでいる枠も見直してください。</>,
            <>シーンのプレビューを確認し、画面に出ているお知らせを読みます。「光る・動く」を使う場合は lilToon が必要です。</>,
            <>プレビューでは正しく、書き出した後だけ異なる場合は、「マテリアルを複製して差し替える」と、髪に割り当てられたマテリアルを確認します。</>,
          ]} />
          <p className={styles.inlineHelp}>解決しない場合は、下の症状別の案内をご確認ください。<a href="#contact">お問い合わせに添える情報</a>もまとめています。</p>
          <h3>症状別の案内</h3>
          {[
            ["選んだ色より暗い・明るい色になる", "「1色から」で「元の髪になじませる」を選ぶと、元の髪の明るさを活かします。選んだ色そのものに近づけたい場合は、v0.8.2 以降の「指定した色にする」を選んでから「この色にする」を押してください。影とハイライトは残ります。"],
            ["髪を移動・拡大縮小したら、毛束を選ぶ位置がずれる", "移動後の位置ずれは v0.8.2 で、拡大縮小した髪の毛束や高さ・左右の位置ずれは v0.9.0 で修正しました。旧版をお使いの場合は正式版に更新してください。"],
            ["書き出したファイルを整理したい", "v0.8.2 以降では、⑤ 書き出しの「書き出したファイルの片付け」を使えます。範囲を選んでファイルを探し、選択したものだけを OS のゴミ箱に移せます。確認画面に出る使用先や影響を確認してから実行してください。"],
            ["片側だけ染めたのに、反対側も変わる", "左右の毛束が同じテクスチャ上の位置（UV）を共有していると、別々の色にはできません。共有している毛束は一緒に変わります。"],
            ["元の色・設定に戻したい", "ベースの色は「元の色に戻す」で戻せます。すべてやり直す場合は「すべて初期状態に戻す」を使ってください。v0.8.1 以降で記録を残して書き出した髪は、元のマテリアルまで戻せます。配色提案は「適用前に戻す」で取り消せます。"],
            ["書き出した髪を選び直すと、毛先などの色が抜ける", "v0.8.0 以前では、書き出した画像を新しい元画像として読み直し、明るさごとに色を割り当て直していたため、部分的な色が失われる場合がありました。v0.8.1 以降に更新してください。旧版の書き出しには復元用の記録がないため、今の見た目を保ったまま編集を始めます。更新後に書き出し直すと、次回からは設定を引き継げます。"],
            ["書き出したら、光や動きがなくなった", "lilToon を使っているか確認し、「マテリアルを複製して差し替える」をオンにして書き出してください。v0.8.1 以降では PNG に編集用の設定も記録しますが、発光と動きの表示にはマテリアルの設定が必要です。"],
            ["プレビューと書き出しの色が合わない", "画面に焼き込みに関するお知らせが出ていないか確認してください。UVアニメーションや AudioLink など、一部の設定はテクスチャに焼き込めずマテリアル側に残ります。Poiyomi のロック済みシェーダーは、ロックを解除してから試してください。"],
          ].map(([q, a]) => <details key={q} className={styles.detail}><summary>{q}</summary><div><p>{a}</p></div></details>)}
        </Section>
        <Section id="updates" label="VERSION NOTES" title="バージョン・更新履歴">
          <p>この説明書は、カラリストの <strong>{VERSION}</strong> に対応しています。「重ねる」は「② 色」の中にあります。</p>
          <h3>v1.0.0：正式版リリース</h3>
          <p>正式版の公開に合わせて、<a href="#tutorials">チュートリアル動画4本</a>を更新しました。</p>
          <h3>v0.9.1：ファイルの片付けとプレビューを修正</h3>
          <p>発光のプレビュー中でも使用中のマテリアルを正しく判定し、ゴミ箱に移す直前にも使用状況を確認するようになりました。シーンの切り替え時や Play モード開始時の表示エラーも修正しました。</p>
          <h3>v0.9.0：上書き保存と髪の選択を改善</h3>
          <p>前回の書き出しへの上書きに対応し、色の計算を16ビットにしてグラデーションの段差を抑えました。拡大縮小した髪の選択位置を修正し、髪以外のオブジェクトに切り替える前に確認できるようにしました。</p>
          <h3>v0.8.2：色の指定とファイルの片付けを改善</h3>
          <ul className={styles.featureList}>
            <li><strong>「1色から」の仕上がりを選択</strong><span>「元の髪になじませる / 指定した色にする」を追加しました。選んだ色そのものに近づけながら、影とハイライトを残せます。</span></li>
            <li><strong>書き出したファイルの片付け</strong><span>現在の髪とケモ耳、またはプロジェクト全体から書き出したファイルを探し、選んだものだけをゴミ箱に移せるようになりました。発光・動きの画像や旧版のファイルも対象です。</span></li>
            <li><strong>毛束選択の位置ずれを修正</strong><span>髪を移動・拡大縮小したあとに、シーンでクリックする位置がずれることがある不具合を修正しました。クリックごとに現在の形から位置を読み直します。</span></li>
          </ul>
          <p className={styles.inlineHelp}>詳しくは <a href="#single-color">「1色から」</a>と<a href="#cleanup">「書き出したファイルの片付け」</a>をご確認ください。</p>
          <h3>v0.8.1：書き出した髪の再編集を修正</h3>
          <p>書き出した髪を選び直すと毛先などの色が抜け、元の髪のように見えることがある不具合を修正しました。テスターの<strong>りうちゃちゃ様</strong>からのご指摘を受けた対応です。ご報告ありがとうございました。</p>
          <ul className={styles.featureList}>
            <li><strong>書き出し時の状態を記録</strong><span>PNG に元のテクスチャ・元のマテリアル・設定を保存。色・レイヤー・選んだ毛束・光る・動く・ケモ耳を引き継げます。</span></li>
            <li><strong>選び直しても続きから編集</strong><span>書き出した画像を新たな元画像として変換し直す方法から、元のテクスチャと記録した設定で作り直す方法に変更しました。</span></li>
            <li><strong>繰り返しの書き出しでも色・陰影を維持</strong><span>毎回、元のテクスチャを使うため、再変換を重ねることによる劣化を防ぎます。</span></li>
            <li><strong>マテリアルの復元と名前を改善</strong><span>複製したマテリアルから元のマテリアルをたどり、初期状態に戻せます。再書き出し後も名前は「元の名前_HairColor」を基本とし、接尾辞が重複しません。</span></li>
          </ul>
          <details className={styles.detail}><summary>原因と開発時の動作確認</summary><div><p>従来は、書き出した画像を新しい元画像として読み込み、明るさごとに1色を割り当てる色の段階へ置き換えていました。このため、毛先だけ別の色にした髪などでは部分的な色が抜ける場合がありました。</p><p>修正後は、書き出したあとに設定を消して髪を選び直し、元のテクスチャ・設定・選んだ毛束・ケモ耳・マテリアルの差し替え記録が復元されることを確認しました。プレビューも書き出した画像とほぼ同じ見た目になることを確認しています。</p></div></details>
          <p className={styles.inlineHelp}>旧版で書き出した髪の扱いと再編集の手順は、<a href="#resume-edit">「書き出した髪を、続きから編集する」</a>をご確認ください。</p>
          <p>旧版 v0.7.x の紹介画像・操作画面は6タブ構成です。旧版の「③ 重ねる」は現在の「② 色」にまとまり、以降のタブ番号が1つずつ前に移っています。</p>
          <details className={styles.detail}><summary>これまでの主な更新</summary><div><ul><li><strong>v0.8.0：</strong>4コースのチュートリアルを追加し、「色」と「重ねる」を同じタブにまとめました。</li><li><strong>v0.7.1：</strong>2〜4色の配色提案、場所ごとの「決める / おまかせ」、適用後の色の再調整に対応。</li><li><strong>v0.7.0：</strong>タブ形式の操作画面と、光る・動く機能を追加。</li><li><strong>v0.6.0：</strong>ハーフカラー、配色提案、左右の耳の色合わせを追加。</li></ul></div></details>
        </Section>
        <Section id="contact" label="SUPPORT" title="利用条件・お問い合わせ">
          <p>カラリストの利用規約をご確認ください。再配布・共有はご遠慮ください。</p>
          <p>アバターやテクスチャの利用規約もご確認ください。使用前にプロジェクトをバックアップしてください。本ツールの使用による損害について、製作者は責任を負いません。</p>
          <p>不具合のご連絡には、Unity・カラリストのバージョン、使用シェーダー、再現手順、エラーがあれば Console の内容を添えていただけると助かります。</p>
          <div className={styles.contactLinks}><a href="https://k713shino.booth.pm/" target="_blank" rel="noopener noreferrer">BOOTH で問い合わせる ↗</a><a href="https://x.com/k713shino" target="_blank" rel="noopener noreferrer">X @k713shino ↗</a></div>
        </Section>
        <a className={styles.backTop} href="#guide">目次に戻る ↑</a>
      </div>
    </div>
    <footer className={styles.pageFooter}><span>ShinoTools</span><p>あなたの「好きな色」を、いつもの Unity で。</p><Link href="/vrchat">← VRChat ページへ</Link></footer>
    </div>
  </article>;
}
