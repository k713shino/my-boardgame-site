import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { GuideToc } from "@/components/tool-guide/GuideToc";
import styles from "@/components/tool-guide/ToolGuide.module.css";
import local from "./page.module.css";

const VERSION = "v1.0.3";
const TITLE = "Surface Snapper | 小物・ネイル・指輪の配置ガイド";
const DESCRIPTION = "アバターの体の表面に、小物・ネイル・指輪を合わせる Unity エディタ拡張。Surface Snapper の導入、小物吸着、ネイルフィッター、リングフィッターの使い方。";
export const metadata: Metadata = {
  title: TITLE, description: DESCRIPTION,
  alternates: { canonical: "/vrchat/surface-snapper" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/vrchat/surface-snapper", images: [{ url: "/images/vrchat/surface-snapper/nail.webp", width: 1240, height: 1000, alt: "Surface Snapper でアバターの指先にネイルを合わせた作例" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/vrchat/surface-snapper/nail.webp"] },
};
const TOC = [
  { title: "はじめる前に", links: [["about", "できること・動作環境"], ["install", "導入・開き方"], ["choose", "使う機能を選ぶ"]] },
  { title: "配置する", links: [["accessory", "① 小物吸着"], ["nail", "② ネイルフィッター"], ["nail-tuning", "ネイルの微調整・地爪"], ["ring", "③ リングフィッター（β）"]] },
  { title: "適用したあと", links: [["save", "保存先・取り外し"], ["faq", "困ったときは"], ["updates", "バージョン・更新履歴"], ["contact", "お問い合わせ"]] },
];
const MODES = [
  { id: "accessory", no: "01", name: "小物吸着", text: "表面をクリックして、小物をぴったり。" },
  { id: "nail", no: "02", name: "ネイル", text: "指先に合わせて、形と位置を調整。" },
  { id: "ring", no: "03", name: "リング（β）", text: "指の太さと節に、指輪を合わせる。" },
];
function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return <section id={id} className={styles.section}><p className={styles.eyebrow}>{label}</p><h2>{title}</h2>{children}</section>;
}
function Steps({ items }: { items: ReactNode[] }) {
  return <ol className={styles.steps}>{items.map((item, i) => <li key={i}><span aria-hidden="true">{i + 1}</span><div>{item}</div></li>)}</ol>;
}
function Note({ children }: { children: ReactNode }) { return <aside className={styles.note}>{children}</aside>; }
function Checkpoint({ children }: { children: ReactNode }) { return <div className={styles.checkpoint}><strong>ここまでできたら</strong><p>{children}</p></div>; }
function Shot({ name, alt, caption, window = false }: { name: string; alt: string; caption: string; window?: boolean }) {
  const src = `/images/vrchat/surface-snapper/${name}.webp`;
  return <figure className={`${local.shot} ${window ? local.window : ""}`}><a href={src} target="_blank" rel="noopener noreferrer" aria-label={`${alt}（新しいタブで拡大）`}><Image src={src} alt={alt} width={window ? 560 : 1240} height={window ? 1021 : 1000} sizes={window ? "(max-width: 700px) 85vw, 440px" : "(max-width: 700px) 85vw, 640px"} /></a><figcaption>{caption} 画像を押すと拡大できます。</figcaption></figure>;
}

export default function SurfaceSnapperPage() {
  return <article className={`${styles.page} ${local.snapPage}`}>
    <GuideToc groups={TOC} label="Surface Snapper 説明書の目次" />
    <div className={styles.pageContent}>
      <div className={styles.breadcrumb}><Link href="/vrchat">VRChat</Link><span aria-hidden="true">/</span><span>Surface Snapper</span></div>
      <header className={styles.hero}>
        <div className={styles.heroTop}><span className={styles.brand}>ShinoTools</span><span>Unity エディタ拡張 for VRChat アバター</span></div>
        <p className={styles.edition}>USER GUIDE <span>{VERSION}</span></p>
        <h1 className={local.heroTitle}>Surface<br />Snapper<span>小物・ネイル・指輪をフィット</span></h1>
        <p className={styles.tagline}>好きな小物を、<br /><mark>ぴったり</mark>その場所へ。</p>
        <p className={styles.heroLead}>表面をクリックして、小物を吸着。<br />ネイルと指輪は指に合わせて、動きにも追従。</p>
        <div className={styles.heroActions}><a href="#install" className={styles.primary}>使いはじめる ↗</a><a href="#choose" className={styles.secondary}>機能を選ぶ ↓</a></div>
        <div className={styles.badges}><span>小物吸着</span><span>ネイルフィッター</span><span>リングフィッター β</span></div>
        <div className={local.examples}><figure><Image src="/images/vrchat/surface-snapper/nail.webp" alt="指先にネイルをフィットさせた作例" width={1240} height={1000} sizes="(max-width: 540px) 80vw, 300px" priority /><figcaption>指先に合わせて、ネイルを装着。</figcaption></figure><figure><Image src="/images/vrchat/surface-snapper/ring.webp" alt="指の節にリングを装着した作例" width={1240} height={1000} sizes="(max-width: 540px) 80vw, 300px" priority /><figcaption>指輪も、指の太さと位置に。</figcaption></figure></div>
      </header>
      <div id="choose" className={styles.guideIntro}><p className={styles.eyebrow}>THREE WAYS TO FIT</p><h2>付けたいものから、選ぶ。</h2><p>表面に置く小物は「小物吸着」、爪は「ネイル」、指の節に付ける指輪は「リング」から始めます。</p></div>
      <div className={styles.flow}>{MODES.map(mode => <a key={mode.id} href={`#${mode.id}`} className={`${styles.flowCard} ${styles.tone1}`}><span>{mode.no}<span aria-hidden="true">↗</span></span><strong>{mode.name}</strong><p>{mode.text}</p></a>)}</div>
      <div className={styles.body}>
        <Section id="about" label="BEFORE YOU START" title="何ができるツール？">
          <p>アバターの体の表面に、小物やネイルを合わせて配置し、ボーンに追従させる Unity エディタ拡張です。小物吸着・ネイルフィッター・リングフィッターの3機能が入っています。</p>
          <h3>動作環境</h3><dl className={styles.specs}><div><dt>動作確認済み</dt><dd>Unity 2022.3.22f1（VCC で作成したアバター用プロジェクト）。それ以外のバージョンは未確認です。</dd></div><div><dt>Modular Avatar</dt><dd>任意。導入済みなら MA Bone Proxy で追従させ、地爪の非表示には MA Shape Changer を使います。未導入でも動作します。</dd></div><div><dt>VRChat SDK</dt><dd>必須ではありません。</dd></div><div><dt>表示言語</dt><dd>日本語 / English</dd></div></dl>
          <Note>リングフィッターは β機能です。自動で合わせたあとも、装着位置と大きさを確認してください。</Note>
        </Section>
        <Section id="install" label="SETUP" title="導入・開き方">
          <Steps items={[
            <><code>ShinoTools_SurfaceSnapper_v1.0.3.unitypackage</code> を Unity プロジェクトにインポートします。</>,
            <><code>Assets/ShinoTools/SurfaceSnapper</code> と共通部品の <code>Assets/ShinoTools/Common</code> が追加されます。</>,
            <><code>Tools → ShinoTools → Surface Snapper</code> から、小物吸着・ネイルフィッター・リングフィッターのいずれかを開きます。</>,
          ]} />
          <p>小物・ネイル・指輪は、先にシーンへ置いてから指定します。ネイルや指輪は、ヒエラルキーの対象を右クリックして対応するフィッターを開くこともできます。</p>
        </Section>
        <Section id="accessory" label="MODE 01 / ACCESSORY SNAP" title="クリックした場所に、小物を。">
          <Steps items={[
            <><code>Tools → ShinoTools → Surface Snapper → 小物吸着 Accessory Snap</code> を開きます。</>,
            <>アバターと、シーンに置いた小物を指定します。</>,
            <>吸着モードを開始し、Scene ビューでアバターの表面を左クリックします。ドラッグすると、表面上を移動できます。</>,
            <>「表面からの浮き」「表面上での回転」「小物の上方向」で、位置と向きを整えます。</>,
            <>最後に吸着した場所のボーンへ追従させます。Modular Avatar があれば MA Bone Proxy を使えます。Esc キーか吸着ボタンでモードを終了します。</>,
          ]} />
          <Shot name="accessory-window" alt="小物吸着の対象と浮き・回転などを設定する画面" caption="小物吸着の操作例。画像は撮影時の画面です。" window />
          <Checkpoint>小物が狙った表面にあり、追従先のボーンが設定されているか確認します。置くだけで終えず、追従の設定まで行ってください。</Checkpoint>
          <Note>表情やポーズを変えたあとは「形状を再取得」を押してください。変更後の形に合わせて配置を調整できます。</Note>
        </Section>
        <Section id="nail" label="MODE 02 / NAIL FITTER" title="非対応のネイルも、指先へ。">
          <Steps items={[
            <><code>Tools → ShinoTools → Surface Snapper → ネイルフィッター Nail Fitter</code> を開きます。</>,
            <>アバターと、シーンに置いたネイルを指定し、「解析する」を押します。ヒエラルキーでネイルを右クリックし「ネイルフィッターで開く」を選ぶと、対象を自動で指定できます。</>,
            <>10本の爪の割り当てとプレビューを確認します。別々のオブジェクトのネイルも、1つのメッシュに10本入っているネイルも使えます。</>,
            <>全体の設定で幅・長さ・浮き・曲面フィットを調整し、必要なら指ごとに微調整します。</>,
            <>「適用」を押すと、爪ごとのメッシュを保存して指先ボーンに追従させます。適用後も、スライダーの変更がそのまま反映されます。</>,
          ]} />
          <Shot name="nail-window" alt="ネイルを解析し、10本の指の割り当てと地爪の設定を確認する画面" caption="解析後の画面例。指の割り当てと「要確認」の表示を確認してから調整します。" window />
          <Shot name="nail" alt="装飾の付いたネイルをアバターの指先に合わせた作例" caption="装着例。爪に付いたチャームなども爪と一緒に動きます。" />
          <Checkpoint>上・横・先端から見て、浮きや食い込み、爪の幅と向きが合っているか確認します。指輪など指の節に付くパーツは「指輪など」欄から装着先を選べます。</Checkpoint>
        </Section>
        <Section id="nail-tuning" label="NAIL DETAILS" title="爪ごとの違いも、整える。">
          <ul className={styles.featureList}><li><strong>地爪を自動で探す</strong><span>アバター本体の爪の位置・形・爪用マテリアルから推測し、付け根の位置・幅・向きを合わせます。</span></li><li><strong>全体の設定</strong><span>幅・長さ・浮き・曲面フィット・形を保って伸縮・輪郭を地爪に合わせる、といった調整ができます。</span></li><li><strong>指ごとの微調整</strong><span>前後・左右・高さ・ひねり・反り・Y軸回転・大きさ・幅・長さ・厚み・先端の反転を調整できます。</span></li><li><strong>元の大きさを保つ</strong><span>自動の大きさ合わせが合わないときは、元の大きさのまま位置と向きだけを合わせられます。</span></li><li><strong>カメラで確かめる</strong><span>上から・横から・先端から・手全体を切り替え、選んだ爪を大きく表示できます。</span></li></ul>
          <h3>地爪を隠すには</h3><p>地爪を消すシェイプキーがあるアバターでは、「地爪を隠す / 表示する」で切り替えます。爪用マテリアルが分かれている場合は、「地爪のマテリアルを透明にする」も使えます。</p>
          <Note>同じ爪用マテリアルを使う足の爪なども透明になる場合があります。シェイプキーも爪用マテリアルもないアバターでは、地爪を非表示にできないため、ネイルで覆って隠します。</Note>
          <p>「輪郭を地爪に合わせる」は地爪を丸ごと検出できた場合に効果があります。1本だけ極端な大きさになる指は、自動で抑えて「要確認」と表示します。</p>
        </Section>
        <Section id="ring" label="MODE 03 / RING FITTER β" title="指輪を、好きな指の節に。">
          <Steps items={[
            <><code>Tools → ShinoTools → Surface Snapper → リングフィッター Ring Fitter (β)</code> を開きます。指輪の右クリックからも開けます。</>,
            <>アバターとシーンに置いた指輪を指定し、「解析する」を押します。穴の向きと内径を自動で測ります。v1.0.3 からは、指の断面をメッシュの切り口から測り、中心と太さを求めます。</>,
            <>付けたい指と節（付け根・中節）、節の中の位置を選びます。</>,
            <>「大きさを指の太さに合わせる」で大きさを自動調整し、必要に応じて大きさ・すき間・回転・前後の反転を調整します。</>,
            <>「適用」を押してメッシュを保存し、選んだ節のボーンに追従させます。Ctrl + Z で取り消せます。</>,
          ]} />
          <Shot name="ring-window" alt="リングの装着先の指・節と大きさを調整する画面" caption="リングフィッターの操作例。形は変えず、位置・向き・大きさを合わせます。" window />
          <Shot name="ring" alt="アバターの薬指に指輪を装着した作例" caption="指輪の装着例。装着後も指の動きに追従します。" />
          <Note>親指の「付け根」は手のひらから出たところの節（基節）、「中節」は指先側の節（末節）です。別のアバターの指ボーンに付いていた指輪は、元の指・節・向きを引き継ぎます。</Note>
        </Section>
        <Section id="save" label="AFTER APPLYING" title="保存先と、元に戻す方法。">
          <h3>ネイルの保存先</h3><p>ネイルフィッターが作ったメッシュと設定は <code>Assets/_NailFitter</code> に保存されます。透明化用マテリアルは <code>Assets/_NailFitter/NailFitter_Invisible.mat</code> です。</p>
          <h3>取り外す</h3><p>ネイルは「取り外す」で適用したものを外し、元のネイルと地爪を戻せます。保存したメッシュを削除するかどうかも選べます。適用操作は Ctrl + Z で取り消せます。</p>
          <p>「適用後、元のネイルを非表示にする」がオンなら、元のネイルは EditorOnly・非アクティブになり、アップロードに含まれません。</p>
          <details className={styles.detail}><summary>ツールをアンインストールする場合</summary><div><p><code>Assets/ShinoTools/SurfaceSnapper</code> を削除します。<code>Assets/ShinoTools/Common</code> は他の ShinoTools 製品と共通なので、使用中の製品がない場合にのみ削除してください。</p><p><code>Assets/_NailFitter</code> の生成物は別に保存されます。使用しているメッシュがないか確認し、不要なものだけを削除してください。</p></div></details>
        </Section>
        <Section id="faq" label="HELP" title="うまく合わないときは。">
          {[
            ["ポーズを変えたら、小物の位置が合わない", "小物吸着の「形状を再取得」を押し、変更後の形状に合わせて配置を調整してください。"],
            ["ネイルの幅・位置・大きさが合わない", "指の割り当てと「要確認」の表示を確認し、全体の設定と指ごとの微調整を使ってください。自動の大きさ合わせが合わない場合は、「元の大きさを保つ」も試せます。"],
            ["地爪が透けたり、はみ出したりする", "地爪を消すシェイプキーや、爪用に分かれたマテリアルがあるか確認してください。どちらもない場合は非表示にできないため、ネイルで覆う形に調整します。"],
            ["足の爪も透明になった", "地爪と同じマテリアルを使う部分も透明になるためです。透明化の前後で、手以外の爪にも影響がないか確認してください。"],
            ["指輪が指からずれたり、めり込んだりする", "v1.0.3 に更新して解析し直してください。指のボーンが中心から外れているアバターで位置がずれる不具合を修正し、メッシュの断面から中心と太さを測るようにしました。解析後も、装着先の指・節・すき間・回転を確認してください。"],
            ["Modular Avatar は必要？", "なくても動作します。導入済みの場合は MA Bone Proxy を使い、ない場合はボーンの子に直接配置できます。"],
          ].map(([q, a]) => <details key={q} className={styles.detail}><summary>{q}</summary><div><p>{a}</p></div></details>)}
          <Note>v1.0.2 以降のネイルフィッターには「診断情報をコピー」があります。うまく合わない場合は、解析結果と設定をテキストでコピーしてお問い合わせに添えられます。</Note>
        </Section>
        <Section id="updates" label="VERSION NOTES" title="バージョン・更新履歴">
          <p>この説明書は <strong>{VERSION}</strong> の実装・同梱説明書をもとにしています。操作画像は撮影時の例のため、一部の表示が異なる場合があります。</p>
          <h3>v1.0.3</h3><p>指のボーンが中心から外れているアバターで、指輪がずれたり、めり込んだりする不具合を修正しました。指の断面をメッシュの切り口から測るようにし、中心と太さをより正確に求めるようにしました。</p>
          <h3>v1.0.2</h3><p>English 表示時のシーンビューの指名が日本語のままだった不具合を修正しました。ネイルフィッターに「診断情報をコピー」を追加しました。</p>
          <details className={styles.detail}><summary>これまでの主な更新</summary><div><ul><li><strong>v1.0.1：</strong>親指のリング装着と、一部アバターの地爪の付け根位置を修正。「浮き」を −0.5 mm まで設定可能にし、英語表示を改善しました。</li><li><strong>v1.0.0：</strong>正式版。ShinoTools 共通デザインと、日本語・英語の切り替えに対応しました。</li></ul></div></details>
        </Section>
        <Section id="contact" label="SUPPORT" title="お問い合わせ">
          <p>不具合のご報告やご質問は、BOOTH のショップページからお願いします。Unity・Surface Snapper のバージョン、使用した機能、再現手順、診断情報や Console のエラー内容を添えてください。</p><div className={styles.contactLinks}><a href="https://k713shino.booth.pm/" target="_blank" rel="noopener noreferrer">BOOTH で問い合わせる ↗</a><a href="https://x.com/k713shino" target="_blank" rel="noopener noreferrer">X @k713shino ↗</a></div>
        </Section>
      </div>
      <footer className={styles.pageFooter}><span>ShinoTools</span><p>好きな小物を、あなたのアバターに。</p><Link href="/vrchat">← VRChat ページへ</Link></footer>
    </div>
  </article>;
}
