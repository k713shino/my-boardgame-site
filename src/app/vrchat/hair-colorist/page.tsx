import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import { hairColoristTutorials } from "@/data/hairColoristTutorials";

const TITLE = "カラリスト | Hair Colorist 説明書";
const DESCRIPTION = "髪の色を、3Dで見ながら染める。Unity エディタ拡張「カラリスト」の導入・配色・グラデーション・発光・書き出しの使い方。";
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/vrchat/hair-colorist" },
  openGraph: {
    title: TITLE, description: DESCRIPTION, url: "/vrchat/hair-colorist",
    images: [{ url: "/images/vrchat/hair-colorist/glow.png", width: 1240, height: 1000, alt: "カラリストでハーフカラーと発光を設定した髪" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/vrchat/hair-colorist/glow.png"] },
};

const TOC = [
  { title: "はじめる前に", links: [["start", "動作環境"], ["install", "導入・開き方"], ["screen", "画面の見方"]] },
  { title: "色を作る", links: [["tutorial-start", "チュートリアルの始め方"], ["tutorials", "4つの動画"], ["hair", "① 髪を選ぶ"], ["color", "② 色を決める・重ねる"], ["glow", "③ 光る・動く"], ["ears", "④ ケモ耳・しっぽ"], ["export", "⑤ 書き出す"]] },
  { title: "困ったとき・その他", links: [["faq", "確認する順番・よくある質問"], ["updates", "バージョンについて"], ["contact", "利用条件・お問い合わせ"]] },
];
const FLOW = [
  { id: "hair", no: "01", title: "髪を選ぶ", text: "前髪も、横髪も、まとめて。", color: "white" },
  { id: "color", no: "02", title: "色を決める・重ねる", text: "お手本・1色・配色提案から。", color: "pink" },
  { id: "glow", no: "03", title: "光る・動く", text: "毛束が光る。毛先へ流れる。", color: "black" },
  { id: "ears", no: "04", title: "ケモ耳・しっぽ", text: "髪とおそろいの色に。", color: "purple" },
  { id: "export", no: "05", title: "書き出す", text: "PNG とマテリアルの複製。", color: "blue" },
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
    <div className={styles.breadcrumb}><Link href="/vrchat">VRChat</Link><span aria-hidden="true">/</span><span>カラリスト 説明書</span></div>
    <header className={styles.hero}>
      <div className={styles.heroTop}><span className={styles.brand}>ShinoTools</span><span>Unity エディタ拡張 for VRChat アバター</span></div>
      <p className={styles.edition}>USER GUIDE <span>v0.8.0 β</span></p>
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
      <p>ツール内の4つのチュートリアルに沿って、髪を選ぶところから書き出しまで。1本約1分〜1分半で流れを確認できます。</p>
      <div className={styles.videoGrid}>{hairColoristTutorials.map((video, index) => {
        const youtubeId = video.youtubeId && /^[A-Za-z0-9_-]{11}$/.test(video.youtubeId) ? video.youtubeId : null;
        return <article className={styles.videoCard} key={video.id}>
          {youtubeId ? <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
            title={`カラリスト：${video.title}のチュートリアル`}
            loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
          /> : <div className={styles.videoPending}><Image src={`/images/vrchat/hair-colorist/tutorial-${video.id}.webp`} alt={`${video.title}チュートリアルの収録画面`} width={1920} height={1080} sizes="(max-width: 540px) 90vw, 420px" /><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><p>YouTube 公開準備中</p></div>}
          <div className={styles.videoDescription}><p className={styles.videoDuration}>{video.duration} / 書き出しまで</p><h3>{video.title}</h3><p>{video.description}</p>{video.id === "flow" && <p className={styles.videoRequirement}>lilToon 対応</p>}</div>
        </article>;
      })}</div>
    </section>

    <div className={styles.manual}>
      <nav className={styles.toc} aria-label="カラリスト説明書の目次"><p>CONTENTS <span>目次</span></p><ol>{TOC.map(group => <li key={group.title}><span className={styles.tocGroup}>{group.title}</span><ol>{group.links.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ol></li>)}</ol></nav>
      <div className={styles.body}>
        <Section id="start" label="BEFORE YOU START" title="はじめに">
          <p>カラリストは、シーン上の3Dの髪を見ながら、髪のテクスチャを染められる Unity エディタ拡張です。元の陰影を活かして、単色からグラデーション、ハーフカラーまで作れます。</p>
          <div className={styles.safe}><strong>安心して、色を試せる。</strong><p>プレビュー中は一時的に表示を差し替えるだけ。元のテクスチャ・マテリアルは変更しません。書き出しも新しいファイルとして保存します。</p></div>
          <h3>動作環境</h3><dl className={styles.specs}><div><dt>Unity</dt><dd>2022.3 / Built-in Render Pipeline</dd></div><div><dt>シェーダー</dt><dd>lilToon / Poiyomi / Standard など、メインテクスチャを持つもの</dd></div><div><dt>光る・動く</dt><dd>lilToon のみ対応</dd></div><div><dt>その他</dt><dd>VRChat SDK・Modular Avatar 不要 / 日本語・English</dd></div></dl>
          <Note>現在は β版です。使い始める前に、Unity プロジェクトのバックアップを取ってください。</Note>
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
          <p>操作するのはカラリストのウィンドウ、仕上がりを見るのは Unity のシーンビューです。次の画像では、操作欄と3Dプレビューを横に並べています。</p>
          <figure className={styles.screenGuide}>
            <a href="/images/vrchat/hair-colorist/tutorial-gradation.webp" target="_blank" rel="noopener noreferrer" aria-label="操作欄と3Dプレビューの画面例を新しいタブで拡大">
              <Image src="/images/vrchat/hair-colorist/tutorial-gradation.webp" alt="左にカラリストの色設定とチュートリアルの案内、右に色を変更した髪の3Dプレビューを並べた画面例" width={960} height={540} sizes="(max-width: 700px) 90vw, 600px" />
              <span className={styles.pinControls}>1</span><span className={styles.pinTutorial}>2</span><span className={styles.pinPreview}>3</span>
            </a>
            <figcaption>グラデーションの調整例。画像を押すと拡大できます。</figcaption>
          </figure>
          <dl className={styles.screenLegend}>
            <div><dt><span>1</span> 操作欄</dt><dd>色、レイヤー、光の設定を変更します。色を重ねる操作も「② 色」にあります。</dd></div>
            <div><dt><span>2</span> チュートリアルの案内</dt><dd>いま行う操作を表示します。案内は操作箇所の近くに移動し、対象の欄が枠で強調されます。</dd></div>
            <div><dt><span>3</span> 3Dプレビュー</dt><dd>変更後の髪を確認します。正面だけでなく、横や後ろからも色の広がりを確かめてください。</dd></div>
          </dl>
        </Section>
        <Section id="tutorial-start" label="FIRST COLOR" title="初めてなら、チュートリアルから。">
          <p>ツール内の案内に沿って、髪の選択から書き出しまで進められます。作りたいものに近いコースを選んでください。</p>
          <Steps items={[
            <>「① 髪」の<strong>「はじめての方へ：チュートリアル」</strong>から、「グラデーション」「メッシュ」「ハーフカラー」「光る・流れる」のいずれかを選びます。</>,
            <>案内に従って髪を指定し、「1色から」でベース色を作ります。操作が済むとチェックが付き、自動で次に進む手順もあります。</>,
            <>色や位置を調整する手順では、シーンで確認してから<strong>「次へ」</strong>を押します。ケモ耳・しっぽがない場合は「スキップ」で進めます。</>,
            <>最後に「書き出す」を押し、新しいテクスチャとマテリアルで仕上がりを確認します。</>,
          ]} />
          <p className={styles.inlineHelp}>先に流れを見たい方は <a href="#tutorials">4つのチュートリアル動画</a>へ。機能を自分で選んで使う場合は、下の <a href="#hair">① 髪を選ぶ</a>から進められます。</p>
        </Section>
        <Section id="hair" label="STEP 01 / ① 髪" title="染めたい髪を選ぶ。">
          <Steps items={[
            <>ヒエラルキーで、髪の <code>SkinnedMeshRenderer</code> を持つオブジェクトを選びます。</>,
            <>「髪」欄に対象が入ったことを確認します。同じアバター内で同じテクスチャを使う前髪・横髪・後ろ髪も、まとめて扱います。</>,
            <>色を変えると、シーンの髪にプレビューされます。髪に複数のマテリアルがある場合は、編集する髪の枠を確認してください。</>,
          ]} />
          <Checkpoint>「髪」欄に対象が入り、シーンで編集する髪を確認できれば、② 色へ進めます。</Checkpoint>
          <details className={styles.detail}><summary>lilToon の 2nd / 3rd テクスチャを使っている場合</summary><div><p>「2nd / 3rd テクスチャの扱い」で選べます。</p><ul><li><strong>髪と一緒に変える：</strong>重ねた見た目ごと色を変えます。</li><li><strong>元の色のまま残す：</strong>インナーカラーや飾りの色を保って焼き込みます。</li><li><strong>合成しない：</strong>テクスチャに焼き込まず、マテリアル側に残します。</li></ul></div></details>
        </Section>
        <Section id="color" label="STEP 02 / ② 色" title="色の決め方は、3通り。">
          <p>「② 色」でベースの色を決めます。決めた色は、そのままシーンの髪に反映されます。</p>
          <div className={styles.methods}><div><span>01</span><h3>お手本の髪から</h3><p>なりたい色の髪のオブジェクト・マテリアル・テクスチャを入れ、<strong>「お手本の色にする」</strong>を押します。元の陰影を残したまま自動変換します。</p></div><div><span>02</span><h3>1色から</h3><p>好きな色を1つ選んで<strong>「この色にする」</strong>を押します。影からハイライトまで自動で作ります。</p></div><div><span>03</span><h3>配色提案から</h3><p>2〜4色を選び、場所ごとに<strong>「決める / おまかせ」</strong>を指定。提案を適用したあとも、「いまの配色」で1色ずつ直せます。</p></div></div>
          <div className={styles.palette}><span className={styles.swatchPink}>根元<br />決める</span><span className={styles.swatchPurple}>中間<br />おまかせ</span><span className={styles.swatchBlue}>毛先<br />決める</span><p>好きな色を決めて、<br /><strong>あとは、おまかせでも。</strong></p></div>
          <Checkpoint>選んだ色がシーンの髪に反映されていることを確認します。ここで仕上がりが決まれば、そのまま <a href="#export">⑤ 書き出し</a>へ進めます。</Checkpoint>
          <h3>同じタブで、色を重ねる</h3><p>「重ねる」からレイヤーを追加します。複数のレイヤーを重ねて仕上げられます。</p>
          <ul className={styles.featureList}><li><strong>グラデーション</strong><span>「毛束ごと」で根元から毛先へ。「髪全体の高さ」で上から下へ。</span></li><li><strong>メッシュ</strong><span>「シーンで毛束を選ぶ」を押し、シーンで毛束をクリック。再クリックで解除、Esc で選択を終了します。</span></li><li><strong>ハーフカラー</strong><span>「＋ ハーフ」で片側だけ別の色に。左右・境目の位置・ぼかしを調整できます。左右はアバター本人から見た向きです。</span></li><li><strong>ブリーチ</strong><span>選んだ範囲を脱色して明るくし、色を乗せられます。</span></li></ul>
          <Shot name="half" alt="ピンクとグリーンに左右を染め分けた髪の背面" caption="ハーフカラーの作例。シーンで後ろ姿も確認しながら調整できます。" />
          <details className={styles.detail}><summary>色の段階・明るさを細かく調整する</summary><div><p>「細かく調整（色の段階・明るさ・色合い）」を開きます。色の段階は左が影、右がハイライト。最大8個のストップで色と位置を指定できます。</p><p>色相・彩度・明るさ・コントラスト・ガンマも調整できます。自動変換で好みの色にならない場合は、ここで仕上げてください。</p></div></details>
        </Section>
        <Section id="glow" label="STEP 03 / ③ 光る・動く" title="色に、動きを。">
          <p>lilToon の発光を使って、髪に最大2つの効果を追加できます。シーンで動きを確かめながら調整します。</p>
          <ul className={styles.featureList}><li><strong>光る</strong><span>選んだ毛束を光らせます。点滅も設定できます。</span></li><li><strong>色が変わる</strong><span>時間とともに、色が移り変わります。</span></li><li><strong>毛先へ流れる</strong><span>根元から毛先へ、色が流れます。</span></li></ul>
          <Shot name="glow" alt="ハーフカラーに発光を重ね、毛先が明るく光った髪" caption="発光の作例（静止画）。動きは Unity のシーン上で確認できます。" />
          <Note><strong>lilToon 専用の機能です。</strong>効果を残して書き出すには、⑤ 書き出しの「マテリアルを複製して差し替える」をオンにしてください。PNG だけでは動きは保存されません。</Note>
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
            <>「書き出す」を押します。ケモ耳・しっぽや発光の設定も一緒に書き出します。</>,
            <>元テクスチャと同じフォルダに、元画像と同じ解像度の <code>元の名前_HairColor.png</code> が保存されます。複製したマテリアルで見た目を確認してください。</>,
          ]} /><Checkpoint>Project ウィンドウに新しい PNG があり、複製したマテリアルが髪に割り当てられていることを確認します。発光を使った場合は、書き出し後も光と動きが残っているか確かめてください。</Checkpoint><Note>元のテクスチャとマテリアルはそのまま残ります。マテリアルの差し替えは <code>Ctrl + Z</code> で戻せます。</Note>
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
            ["片側だけ染めたのに、反対側も変わる", "左右の毛束が同じテクスチャ上の位置（UV）を共有していると、別々の色にはできません。共有している毛束は一緒に変わります。"],
            ["元の色・設定に戻したい", "ベースの色は「元の色に戻す」で戻せます。すべてやり直す場合は「すべて初期状態に戻す」を使ってください。配色提案は「適用前に戻す」で取り消せます。"],
            ["書き出したら、光や動きがなくなった", "lilToon を使っているか確認し、「マテリアルを複製して差し替える」をオンにして書き出してください。発光と動きは、テクスチャではなくマテリアルに設定されます。"],
            ["プレビューと書き出しの色が合わない", "画面に焼き込みに関するお知らせが出ていないか確認してください。UVアニメーションや AudioLink など、一部の設定はテクスチャに焼き込めずマテリアル側に残ります。Poiyomi のロック済みシェーダーは、ロックを解除してから試してください。"],
          ].map(([q, a]) => <details key={q} className={styles.detail}><summary>{q}</summary><div><p>{a}</p></div></details>)}
        </Section>
        <Section id="updates" label="VERSION NOTES" title="バージョンについて">
          <p>この説明書は、現在の Unity プロジェクトの <strong>v0.8.0 β</strong> の画面構成に合わせています。「重ねる」は「② 色」の中にあります。</p>
          <p>旧版 v0.7.x の紹介画像・操作画面は6タブ構成です。旧版の「③ 重ねる」は現在の「② 色」にまとまり、以降のタブ番号が1つずつ前に移っています。</p>
          <details className={styles.detail}><summary>これまでの主な更新</summary><div><ul><li><strong>v0.7.1：</strong>2〜4色の配色提案、場所ごとの「決める / おまかせ」、適用後の色の再調整に対応。</li><li><strong>v0.7.0：</strong>タブ形式の操作画面と、光る・動く機能を追加。</li><li><strong>v0.6.0：</strong>ハーフカラー、配色提案、左右の耳の色合わせを追加。</li></ul></div></details>
        </Section>
        <Section id="contact" label="SUPPORT" title="利用条件・お問い合わせ">
          <p>現在はテスター向けの先行版です。配布された β版はテスターご本人のみご使用ください。再配布・共有はご遠慮ください。</p>
          <p>アバターやテクスチャの利用規約もご確認ください。使用前にプロジェクトをバックアップしてください。本ツールの使用による損害について、製作者は責任を負いません。</p>
          <p>不具合のご連絡には、Unity・カラリストのバージョン、使用シェーダー、再現手順、エラーがあれば Console の内容を添えていただけると助かります。</p>
          <div className={styles.contactLinks}><a href="https://k713shino.booth.pm/" target="_blank" rel="noopener noreferrer">BOOTH で問い合わせる ↗</a><a href="https://x.com/k713shino" target="_blank" rel="noopener noreferrer">X @k713shino ↗</a></div>
        </Section>
        <a className={styles.backTop} href="#guide">目次に戻る ↑</a>
      </div>
    </div>
    <footer className={styles.pageFooter}><span>ShinoTools</span><p>あなたの「好きな色」を、いつもの Unity で。</p><Link href="/vrchat">← VRChat ページへ</Link></footer>
  </article>;
}
