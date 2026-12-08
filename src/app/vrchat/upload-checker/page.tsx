import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { GuideToc } from "@/components/tool-guide/GuideToc";
import styles from "@/components/tool-guide/ToolGuide.module.css";
import local from "./page.module.css";

const TITLE = "アップロード前チェック | Upload Checker 説明書";
const DESCRIPTION = "VRChat にアップロードする前に、サイズ・テクスチャメモリ・パフォーマンスランクを Unity で確認。ShinoTools「アップロード前チェック」の導入、軽量化、プレビューの使い方。";
export const metadata: Metadata = {
  title: TITLE, description: DESCRIPTION,
  alternates: { canonical: "/vrchat/upload-checker" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/vrchat/upload-checker", images: [{ url: "/images/vrchat/upload-checker/overview.webp", width: 560, height: 1021, alt: "アップロード前チェックのサイズ・テクスチャメモリ・ランクの確認画面" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/vrchat/upload-checker/overview.webp"] },
};
const TOC = [
  { title: "はじめる前に", links: [["about", "できること・動作環境"], ["install", "導入・開き方"]] },
  { title: "調べる", links: [["quick", "① アバターを選んで調べる"], ["results", "② 結果の読み方"], ["build", "ビルドして正確に調べる"], ["platform", "PC・Quest・iOS の違い"]] },
  { title: "軽くする・見た目を確かめる", links: [["textures", "③ テクスチャ軽量化"], ["mesh", "④ 隠れメッシュの削除"], ["preview", "⑤ 見た目をプレビュー"]] },
  { title: "困ったとき・その他", links: [["faq", "よくある質問"], ["updates", "バージョン・更新履歴"], ["contact", "利用条件・お問い合わせ"]] },
];
const FLOW = [
  ["quick", "01", "まず調べる", "アバターと確認する環境を選択。"],
  ["results", "02", "結果を読む", "サイズ・メモリ・ランクを確認。"],
  ["textures", "03", "テクスチャ", "大きい画像を見つけて軽量化。"],
  ["mesh", "04", "メッシュ", "見えない面の削除を設定。"],
  ["preview", "05", "見た目を確認", "処理後のアバターを比較。"],
];
function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return <section id={id} className={styles.section}><p className={styles.eyebrow}>{label}</p><h2>{title}</h2>{children}</section>;
}
function Steps({ items }: { items: ReactNode[] }) {
  return <ol className={styles.steps}>{items.map((item, i) => <li key={i}><span aria-hidden="true">{i + 1}</span><div>{item}</div></li>)}</ol>;
}
function Note({ children }: { children: ReactNode }) { return <aside className={styles.note}>{children}</aside>; }
function Checkpoint({ children }: { children: ReactNode }) { return <div className={styles.checkpoint}><strong>ここまでできたら</strong><p>{children}</p></div>; }
function Shot({ name, alt, caption, wide = false }: { name: string; alt: string; caption: string; wide?: boolean }) {
  const src = `/images/vrchat/upload-checker/${name}.webp`;
  return <figure className={`${local.shot} ${wide ? local.wideShot : ""}`}><a href={src} target="_blank" rel="noopener noreferrer" aria-label={`${alt}（新しいタブで拡大）`}><Image src={src} alt={alt} width={wide ? 1240 : 560} height={wide ? 1000 : 1021} sizes="(max-width: 700px) 85vw, 440px" /></a><figcaption>{caption} 画像を押すと拡大できます。</figcaption></figure>;
}

export default function UploadCheckerPage() {
  return <article className={`${styles.page} ${local.uploadPage}`}>
    <GuideToc groups={TOC} label="アップロード前チェック説明書の目次" />
    <div className={styles.pageContent}>
      <div className={styles.breadcrumb}><Link href="/vrchat">VRChat</Link><span aria-hidden="true">/</span><span>アップロード前チェック</span></div>
      <header className={styles.hero}>
        <div className={styles.heroTop}><span className={styles.brand}>ShinoTools</span><span>Unity エディタ拡張 for VRChat アバター</span></div>
        <p className={styles.edition}>USER GUIDE <span>v1.0.1</span></p>
        <h1 className={local.heroTitle}>アップロード前<br />チェック<span>Upload Checker</span></h1>
        <p className={styles.tagline}>そのアバター、<br /><mark>上げる前に</mark>確かめる。</p>
        <p className={styles.heroLead}>サイズも、テクスチャメモリも、ランクも。<br />重いところを見つけて、見た目を確かめながら軽量化。</p>
        <div className={styles.heroActions}><a href="#install" className={styles.primary}>使いはじめる ↗</a><a href="#quick" className={styles.secondary}>使い方を見る ↓</a></div>
        <div className={styles.badges}><span>PC / Quest / iOS</span><span>元の素材を保って軽量化</span><span>ビルドのみ・アップロードなし</span></div>
        <figure className={local.heroScreenshot}><Image src="/images/vrchat/upload-checker/overview.webp" alt="対象アバターと調べる環境の選択、その下にサイズ・メモリ・各項目のランクを表示した実際の画面" width={560} height={1021} sizes="(max-width: 700px) 80vw, 420px" priority /><figcaption>実際の操作画面。表示値は撮影時のアバター・環境による一例です。</figcaption></figure>
      </header>
      <div className={styles.guideIntro}><p className={styles.eyebrow}>CHECK & OPTIMIZE</p><h2>調べる、軽くする、見比べる。</h2><p>最初は「すぐ調べる」から。結果を見て、必要な軽量化だけを設定できます。</p></div>
      <div className={styles.flow}>{FLOW.map(([id, no, title, text]) => <a href={`#${id}`} key={id} className={`${styles.flowCard} ${styles.tone1}`}><span>{no}<span aria-hidden="true">↗</span></span><strong>{title}</strong><p>{text}</p></a>)}</div>
      <div className={styles.body}>
        <Section id="about" label="BEFORE YOU START" title="アップロード前に、何が分かる？">
          <p>VRChat にアップロードしたときのサイズやランクを、Unity 上で確認するツールです。重いテクスチャやメッシュの内訳、前回の確認からの変化も表示します。</p>
          <div className={styles.safe}><strong>確認だけでも、使えます。</strong><p>「すぐ調べる」はアバターのコピーを使って確認します。「ビルドして調べる」もビルドだけを実行し、VRChat へのアップロードは行いません。</p></div>
          <h3>必要なもの</h3><dl className={styles.specs}><div><dt>Unity</dt><dd>2022.3</dd></div><div><dt>VRChat SDK</dt><dd>SDK3 Avatars 3.5 以降</dd></div><div><dt>NDMF</dt><dd>任意。導入済みなら Modular Avatar・AAO・VRCQuestTools などの処理後の状態を確認できます。</dd></div><div><dt>ビルドによる確認</dt><dd>VRChat SDK のコントロールパネルへのログインが必要です。</dd></div></dl>
          <Note>NDMF がない場合や処理に失敗した場合は、処理前の状態で調べることがあります。画面のお知らせをご確認ください。</Note>
        </Section>
        <Section id="install" label="SETUP" title="導入・開き方">
          <Steps items={[
            <>配布された <code>.unitypackage</code> を Project ウィンドウにドラッグ＆ドロップし、インポートします。</>,
            <><code>Assets/ShinoTools/UploadChecker</code> と共通 UI の <code>Assets/ShinoTools/Common</code> が追加されます。ほかの ShinoTools 製品と同じプロジェクトでも使用できます。</>,
            <>Unity のメニューから <code>Tools → ShinoTools → アップロード前チェック Upload Checker</code> を開きます。ヒエラルキーでアバターを右クリックし、<code>ShinoTools → アップロード前チェック</code> からも開けます。</>,
          ]} />
        </Section>
        <Section id="quick" label="STEP 01 / QUICK CHECK" title="まずは、すぐ調べる。">
          <Steps items={[
            <>「アバター」に、確認したいアバターを指定します。</>,
            <>「調べる環境」で <strong>PC / Quest / iOS</strong> を選びます。まずは現在のビルドターゲットと同じ環境で確認してください。</>,
            <>「すぐ調べる」を押します。アバターのコピーを処理し、数秒〜十数秒を目安に結果を表示します。</>,
          ]} />
          <Checkpoint>「概要」に対象アバターのランクと各項目の数値が表示されたら、結果を確認します。軽量化したあとは、もう一度調べて前回との差を見てください。</Checkpoint>
          <h3>2つの調べ方</h3>
          <div className={local.tableScroll}><table className={local.table}><thead><tr><th scope="col">調べ方</th><th scope="col">分かること</th><th scope="col">注意点</th></tr></thead><tbody><tr><th scope="row">すぐ調べる</th><td>ランク、テクスチャメモリ、テクスチャ・メッシュの内訳、非圧縮サイズの目安</td><td>NDMF の処理を反映。VRCFury の処理は反映しません。</td></tr><tr><th scope="row">ビルドして調べる</th><td>ダウンロードサイズ、非圧縮サイズ、ファイルに含まれるものの内訳</td><td>SDK へのログインが必要。ビルド1回分の時間がかかります。</td></tr></tbody></table></div>
        </Section>
        <Section id="results" label="STEP 02 / READ THE RESULTS" title="重いところを、見つける。">
          <ul className={styles.featureList}><li><strong>概要</strong><span>ダウンロードサイズ・非圧縮サイズ・テクスチャメモリ・総合ランクを確認します。各パフォーマンス項目にマウスを乗せると、ランクの基準値を確認できます。</span></li><li><strong>テクスチャ</strong><span>メモリ量の大きい画像と、使用しているマテリアルを確認します。画像を小さくした場合に減るメモリの量も表示します。</span></li><li><strong>メッシュ</strong><span>メッシュごとのデータ量の目安を確認します。頂点・シェイプキー・ウェイトなどの内訳から、負荷の大きいものを探します。</span></li><li><strong>ファイルの中身</strong><span>ビルドしたファイルに何が入っているかを確認します。「ビルドして調べる」のあとに使います。</span></li></ul>
          <Shot name="contents" alt="ビルド結果に含まれるファイルの内訳を表示する画面" caption="「ファイルの中身」の画面例。サイズや構成はアバターによって異なります。" />
          <Note>ダウンロードサイズと非圧縮サイズは別の値です。「すぐ調べる」だけではダウンロードサイズは測れません。サイズを確定したいときは、次のビルドによる確認を行ってください。</Note>
        </Section>
        <Section id="build" label="BUILD CHECK" title="サイズを、ビルドで確かめる。">
          <Steps items={[
            <>VRChat SDK のコントロールパネルを開き、ログインして「Builder」タブを表示します。</>,
            <>対象アバターと環境を確認し、「ビルドして調べる」を押します。</>,
            <>ビルド完了後、「概要」のダウンロードサイズ・非圧縮サイズと、「ファイルの中身」を確認します。</>,
          ]} /><p>VRChat SDK でビルドするため、VRCFury を含む処理が反映されます。実際のアップロードは行いません。</p>
        </Section>
        <Section id="platform" label="PLATFORMS" title="PC・Quest・iOS を比べる。">
          <p>環境ごとに最後の結果が残ります。同じ環境・同じ条件で調べ直すと、調整前後の違いを確かめやすくなります。</p>
          <ul className={styles.featureList}><li><strong>現在のビルドターゲットと同じ環境</strong><span>その環境での処理結果を確認できます。</span></li><li><strong>別の環境を「すぐ調べる」</strong><span>その環境用のインポート設定から計算した目安です。VRCQuestTools などのモバイル向け変換は反映されません。</span></li><li><strong>切り替えてビルドして調べる</strong><span>確認後、ビルドターゲットを切り替えてビルドします。切り替えには数分かかることがあります。</span></li></ul>
          <Note>目安の結果と、その環境へ切り替えて処理した結果は異なることがあります。最終確認は対象の環境で行ってください。</Note>
        </Section>
        <Section id="textures" label="STEP 03 / TEXTURES" title="大きい画像から、軽くする。">
          <Steps items={[
            <>「テクスチャ」タブで、メモリを多く使っている画像を確認します。</>,
            <>「テクスチャ軽量化を使う」をオンにし、目標ランクと最大サイズを設定します。PC とモバイルで別々に設定できます。</>,
            <>小さくしたくない画像には「守る」を指定し、プレビューで見た目を確認します。</>,
            <>もう一度「すぐ調べる」を押し、テクスチャメモリと前回との差を確認します。</>,
          ]} />
          <Shot name="textures" alt="テクスチャ軽量化の目標ランクや最大サイズを設定する画面" caption="テクスチャ軽量化の設定例。元の画像やインポート設定を変更せず、アップロード時に縮小したコピーへ差し替えます。" />
          <h3>自動で守るもの・軽くするもの</h3><ul className={styles.featureList}><li><strong>顔・目・メイク</strong><span>名前から判断して縮小を避けます。判断が合わない場合は、画像ごとの「守る」で指定できます。</span></li><li><strong>細かい模様や、肌の入れ墨</strong><span>柄・文字・レースなどがぼやける手前で縮小を止めます。肌の細かい模様も保護します。</span></li><li><strong>未使用の画像・ほぼ一色の画像</strong><span>lilToon の無効な機能に設定されている画像は外し、ほぼ一色の画像は小さくします。</span></li></ul>
          <Note>目標ランクはテクスチャメモリについての目標です。ほかの項目が原因で、総合ランクが上がらない場合もあります。</Note>
          <Checkpoint>設定はアバターの Texture Slimmer コンポーネントに保存されます。元のテクスチャ・マテリアル・インポート設定は変更しません。</Checkpoint>
        </Section>
        <Section id="mesh" label="STEP 04 / MESHES" title="見えない面を、減らす。">
          <Steps items={[
            <>「メッシュ」タブで「隠れメッシュの削除を使う」をオンにします。</>,
            <>縮小されてほぼ見えない面や、衣装の内側に隠れた面を対象に設定します。</>,
            <>「消す面をシーンビューで確認」を押し、消える範囲を確かめます。理由ごとに消す・残すを選べます。</>,
            <>プレビューと再チェックで、見た目とポリゴン数の変化を確認します。</>,
          ]} />
          <Shot name="mesh" alt="隠れメッシュの削除候補を設定し、消す面を確認する画面" caption="削除する面の確認例。表示色の意味を確かめ、残したい部分が含まれていないか確認してください。" />
          <ul className={styles.featureList}><li><strong>赤：削除する面</strong><span>アップロード時に消える部分です。</span></li><li><strong>青：候補だが残す面</strong><span>削除候補でも、安全のため残している部分です。</span></li><li><strong>黄：境界として残す面</strong><span>見える部分との境界に残す面です。</span></li></ul>
          <p>トグルで脱げる衣装・PhysBone で揺れる部分・透ける部分は、安全のため「隠す側」に数えません。設定は Mesh Trimmer コンポーネントに保存され、元のメッシュファイルは変更しません。</p>
          <h3>AAO と組み合わせる</h3><p>AAO が導入済みなら、このタブから「Trace and Optimize」を追加できます。使わないシェイプキー・ボーンの削除やメッシュの統合は AAO に任せ、このツールの軽量化は AAO などの NDMF 処理より前に行います。</p>
        </Section>
        <Section id="preview" label="STEP 05 / PREVIEW" title="軽くしたあとも、見比べる。">
          <Steps items={[
            <>対象カードの「アップロード時の見た目をプレビュー」を押します。</>,
            <>「横に並べる」で比較するか、「入れ替える」で元のアバターの位置に表示します。</>,
            <>顔や肌、細かい模様、衣装の内側などを見て、軽量化による変化を確認します。</>,
          ]} />
          <Shot name="preview" alt="元のアバターと処理後のアバターをシーンに横並びで表示した例" caption="横に並べたプレビューの例。見た目と数値を合わせて確認できます。" wide />
          <Note>プレビューはシーンに保存されず、閉じる・再コンパイル・プレイモードへの移行・シーンを閉じるときに消えます。「入れ替える」も、元のアバターをシーンビューで一時的に隠すだけです。</Note>
          <p>プレビューは現在のビルドターゲットでの状態です。編集中は PhysBone や表情・メニューは動かず、VRCFury の処理も反映されません。VRCFury を含む値の確認には、ビルドによるチェックを使ってください。</p>
        </Section>
        <Section id="faq" label="HELP" title="困ったときは。">
          {[
            ["ビルドして調べられない", "VRChat SDK のコントロールパネルを開いてログインし、Builder タブが表示された状態で再度実行してください。Console や画面のお知らせにエラーがないかも確認します。"],
            ["SDK の表示よりテクスチャメモリが大きい", "衣装の色替えなど、アニメーションで切り替わるマテリアルの画像も数えます。SDK のビルド画面には入らない画像があるため、差が出ることがあります。"],
            ["VRChat のダウンロードサイズと少し違う", "ツールは SDK が実際にアップロードするファイルを測ります。VRChat 側の処理で、アップロード後の表示がわずかに小さくなる場合があります。"],
            ["軽量化したのにランクが変わらない", "総合ランク以外に、テクスチャメモリやポリゴン数など、各項目のランクを見てください。別の項目が全体のランクに影響していることがあります。"],
            ["別の環境を選ぶと、結果が違う", "ビルドターゲットと違う環境の簡易チェックは目安です。対象の環境へ切り替え、ビルドして確認してください。"],
            ["プレビューで揺れものやメニューが動かない", "編集中のプレビューでは PhysBone・表情・メニューは動きません。プレビューの仕様です。"],
          ].map(([q, a]) => <details key={q} className={styles.detail}><summary>{q}</summary><div><p>{a}</p></div></details>)}
        </Section>
        <Section id="updates" label="VERSION NOTES" title="バージョン・更新履歴">
          <p>この説明書は <strong>v1.0.1</strong> の実装・同梱説明書をもとにしています。画像は撮影時の操作例です。</p><h3>v1.0.1</h3><ul className={styles.featureList}><li><strong>アニメーションで切り替わる画像も計算</strong><span>テクスチャメモリに、切り替え先のマテリアルの画像を含めるようにしました。</span></li><li><strong>透ける衣装の判定を改善</strong><span>レースなどの細かな透かしを持つ服を「隠す側」と判定しにくくし、lilToon のアルファマスクにも対応しました。</span></li><li><strong>透かしの模様を保護</strong><span>テクスチャ軽量化で、細かな透かしがつぶれる手前で縮小を止めるようにしました。</span></li></ul><p>v1.0.0：初版。</p>
        </Section>
        <Section id="contact" label="SUPPORT" title="利用条件・お問い合わせ">
          <p>本ツールの改変と商用利用は可能です。本ツール本体および改変版の再配布・再販売は禁止します。</p><p>お問い合わせには、Unity・アップロード前チェック・VRChat SDK のバージョン、調べた環境、実行した操作、画面や Console のエラー内容を添えてください。</p><div className={styles.contactLinks}><a href="https://k713shino.booth.pm/" target="_blank" rel="noopener noreferrer">BOOTH で問い合わせる ↗</a><a href="https://x.com/k713shino" target="_blank" rel="noopener noreferrer">X @k713shino ↗</a></div>
        </Section>
      </div>
      <footer className={styles.pageFooter}><span>ShinoTools</span><p>アップロード前のひと手間を、Unity の中で。</p><Link href="/vrchat">← VRChat ページへ</Link></footer>
    </div>
  </article>;
}
