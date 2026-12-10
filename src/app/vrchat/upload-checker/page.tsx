import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { GuideToc } from "@/components/tool-guide/GuideToc";
import styles from "@/components/tool-guide/ToolGuide.module.css";
import local from "./page.module.css";

const VERSION = "v1.2.0";
const TITLE = "アップロード前チェック | Upload Checker 説明書";
const DESCRIPTION = "VRChat にアップロードする前に、サイズ・テクスチャメモリ・パフォーマンスランクを Unity で確認。ShinoTools「アップロード前チェック」の導入、目標ランクへの軽量化、マテリアルスロット削減、AAO・Meshia連携の使い方。";
export const metadata: Metadata = {
  title: TITLE, description: DESCRIPTION,
  alternates: { canonical: "/vrchat/upload-checker" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/vrchat/upload-checker", images: [{ url: "/images/vrchat/upload-checker/overview.webp", width: 560, height: 1021, alt: "アップロード前チェックのサイズ・テクスチャメモリ・ランクの確認画面" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/vrchat/upload-checker/overview.webp"] },
};
const TOC = [
  { title: "はじめる前に", links: [["about", "できること・動作環境"], ["install", "導入・開き方"]] },
  { title: "調べる", links: [["quick", "① アバターを選んで調べる"], ["results", "② 結果の読み方"], ["build", "ビルドして正確に調べる"], ["platform", "PC・Quest・iOS の違い"]] },
  { title: "軽くする・見た目を確かめる", links: [["rank", "目標ランク・削減プラン"], ["merge", "AAOでメッシュ・画像をまとめる"], ["material-slots", "マテリアルスロットの削減プラン"], ["meshia", "Meshiaでポリゴンを減らす"], ["textures", "③ テクスチャ軽量化"], ["mesh", "④ 隠れメッシュの削除"], ["preview", "⑤ 見た目をプレビュー"]] },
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
        <p className={styles.edition}>USER GUIDE <span>{VERSION}</span></p>
        <h1 className={local.heroTitle}>アップロード前<br />チェック<span>Upload Checker</span></h1>
        <p className={styles.tagline}>そのアバター、<br /><mark>上げる前に</mark>確かめる。</p>
        <p className={styles.heroLead}>サイズも、テクスチャメモリも、ランクも。<br />目標ランクへのプランを確認して、見た目を確かめながら軽量化。</p>
        <div className={styles.heroActions}><a href="#install" className={styles.primary}>使いはじめる ↗</a><a href="#quick" className={styles.secondary}>使い方を見る ↓</a></div>
        <div className={styles.badges}><span>PC / Quest / iOS</span><span>目標ランクへの削減プラン</span><span>ビルドのみ・アップロードなし</span></div>
        <figure className={local.heroScreenshot}><Image src="/images/vrchat/upload-checker/overview.webp" alt="対象アバターと調べる環境の選択、その下にサイズ・メモリ・各項目のランクを表示した実際の画面" width={560} height={1021} sizes="(max-width: 700px) 80vw, 420px" priority /><figcaption>実際の操作画面。表示値は撮影時のアバター・環境による一例です。旧版の画面のため、現在は「目標ランク」タブが追加されています。</figcaption></figure>
      </header>
      <div className={styles.guideIntro}><p className={styles.eyebrow}>CHECK & OPTIMIZE</p><h2>調べる、軽くする、見比べる。</h2><p>最初は「すぐ調べる」から。結果を見て、必要な軽量化だけを設定できます。</p></div>
      <div className={styles.flow}>{FLOW.map(([id, no, title, text]) => <a href={`#${id}`} key={id} className={`${styles.flowCard} ${styles.tone1}`}><span>{no}<span aria-hidden="true">↗</span></span><strong>{title}</strong><p>{text}</p></a>)}</div>
      <div className={styles.body}>
        <Section id="about" label="BEFORE YOU START" title="アップロード前に、何が分かる？">
          <p>VRChat にアップロードしたときのサイズやランクを、Unity 上で確認するツールです。重いテクスチャやメッシュの内訳、前回の確認からの変化も表示します。「目標ランク」タブから削減プランを作り、AAO や Meshia と連携した軽量化も設定できます。v1.2.0 では、見た目への影響を段階別に確認できるマテリアルスロットの削減プランも追加されました。</p>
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
          <ul className={styles.featureList}><li><strong>概要</strong><span>ダウンロードサイズ・非圧縮サイズ・テクスチャメモリ・総合ランクを確認します。各パフォーマンス項目にマウスを乗せると、ランクの基準値を確認できます。</span></li><li><strong>目標ランク</strong><span>目標に届かない項目と削減プランを確認します。PhysBone などの削減、AAO によるメッシュ統合、Meshia によるポリゴン削減を設定できます。</span></li><li><strong>テクスチャ</strong><span>メモリ量の大きい画像と、使用しているマテリアルを確認します。画像を小さくした場合に減るメモリの量も表示します。</span></li><li><strong>メッシュ</strong><span>メッシュごとのデータ量の目安を確認します。頂点・シェイプキー・ウェイトなどの内訳から、負荷の大きいものを探します。</span></li><li><strong>ファイルの中身</strong><span>ビルドしたファイルに何が入っているかを確認します。「ビルドして調べる」のあとに使います。</span></li></ul>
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
        <Section id="rank" label="TARGET RANK" title="目標を決めて、プランを確認。">
          <p>「目標ランク」タブで Excellent / Good / Medium / Poor を選ぶと、目標に届かない項目を減らすための削減プランを作ります。シーン上のアバターは変更せず、確定した内容をアップロード時だけ反映します。</p>
          <Steps items={[
            <>「調べる環境」で PC・Quest・iOS を選び、「目標ランク」タブで目標を指定します。PC と Quest / iOS は別々の目標・プランを持てます。</>,
            <>候補を確認し、残したいものを「守る」、必ず外すものを「必ず消す」に指定します。</>,
            <>内容を確認してプランを確定します。確定するまでは削除しません。</>,
            <>「すぐ調べる」または「ビルドして調べる」で効果を確認します。設定は Rank Reducer コンポーネントとしてアバターに保存されます。</>,
          ]} />
          <h3>プランで減らせるもの</h3>
          <p>PhysBone・PhysBone コライダー・Contact・ライト・パーティクル・Audio Source・Trail Renderer・Line Renderer・Cloth が対象です。PhysBone コライダーは PhysBone から外します。</p>
          <p>オフのもの、小物、通常のもの、髪・スカート・しっぽなど目立つものの順を基本に、名前や減る量から候補を選びます。目標に届いた項目は、それ以上削減しません。AAO の Merge PhysBone など、他のツールが使っているものは削除しません。</p>
          <Note><strong>v1.1.1 から更新したら、プランを確定し直してください。</strong><p>v1.1.1 で確定したプランは再確定が必要です。また、確定後に PhysBone・コライダー・Contact などを追加・削除・並べ替え・改名すると、別のものを消さないよう、確定済みの削減プランを使わずにアップロードします。Console と「すぐ調べる」に警告が出たら、「目標ランク」で内容を確認し、確定し直してください。</p></Note>
          <p>削除候補の選択には名前による判断も含みます。残したいものを「守る」に指定し、確定前に対象を確認してください。</p>
          <Checkpoint>テクスチャ・ポリゴン・メッシュ・マテリアル・ボーンなどは、この削除プランだけで減らすものではありません。画面の案内から、テクスチャ軽量化・隠れメッシュの削除・AAO・Meshia を組み合わせます。</Checkpoint>
        </Section>
        <Section id="merge" label="AAO INTEGRATION" title="メッシュと画像を、まとめる。">
          <p>AAO が導入済みなら、「目標ランク」タブでスキンメッシュ数・メッシュ数・マテリアルスロット数が目標に届かないときに「メッシュをまとめる」を使えます。アップロード時だけ AAO の Merge Skinned Mesh を付け、シーン上のアバターは変更しません。</p>
          <ul className={styles.featureList}>
            <li><strong>表示の切り替えを保ってまとめる</strong><span>常時表示のメッシュはまとめ、Exメニューなどで出し入れするものは同じ切り替えのグループごとに統合します。切り替えのアニメーションも引き継ぎます。</span></li>
            <li><strong>まとめないものは理由を表示</strong><span>顔のメッシュ、Cloth が付いたメッシュ、切り替えが重なっているメッシュに加え、VRCFury の Toggle・Full Controller・Armature Link などで切り替える・操作するメッシュも統合対象から外します。同じマテリアルを使う部分は1つのスロットにまとめます。</span></li>
            <li><strong>テクスチャをまとめる（アトラス化）</strong><span>AAO の Merge Material を使い、テクスチャごとマテリアルをまとめてスロット数を減らせます。lilToon が対象です。</span></li>
          </ul>
          <h3>Trace and Optimize の追加を選ぶ</h3>
          <p>「AAO の Trace and Optimize も使う」で、未追加の場合にアップロード時だけ付けるかを選べます。すでにアバターに付いている場合は、その設定をそのまま使います。</p>
          <h3>アトラス化の2つの方針</h3>
          <p>「見た目が変わらないものだけ」は、同じシェーダーで、テクスチャ以外の設定がすべて同じものをまとめます。「設定が近いものもまとめる」は、描き方が同じなら、影の色や境界などを基準マテリアルに揃えます。揃える設定はマテリアルごとに表示し、「まとめない」も選べます。</p>
          <p>v1.2.0 では、無効な機能にテクスチャが残っていてもアトラス化できるようになりました。「まとめない」がテクスチャ軽量化と同時に使うと効かなかった不具合も修正しました。</p>
          <p>タイリング・オフセット、同じ面の重ね描画、アニメーションによる値やマテリアルの変化、0〜1の外にある UV などを使うものは、アトラス化の対象から外します。画像が上限サイズに入りきらない場合は、全体を半分にします。</p>
          <Note><strong>「脱がない衣装」を使う場合</strong><p>現在着ている服を常時表示のメッシュと一緒にまとめます。その服は Exメニューで消せなくなります。最初から非表示の小物や下着などの切り替えは使えます。<a href="#mesh">隠れメッシュの削除</a>と共通の設定なので、そちらの説明も確認してください。</p></Note>
        </Section>
        <Section id="material-slots" label="NEW IN v1.2.0 / MATERIAL SLOTS" title="見た目への影響を見て、スロットを減らす。">
          <p>マテリアルスロット数が目標ランクに届かない場合は、「目標ランク」タブの「マテリアルスロットの削減プラン」を確認します。AAO が必要です。見た目への影響が小さい方法から選び、足りない場合だけ次の段階の方法を、減る数が多い順に追加します。</p>
          <Steps items={[
            <>まず「すぐ調べる」を実行します。結果がある場合は、AAO などで処理した実際のスロット数をもとにプランを作ります。</>,
            <>「目標ランク」で、目標のスロット数・現在の数・プラン適用後の見込みと、それぞれの方法の影響を確認します。</>,
            <>使いたくない方法は「守る」、必ず採用したい方法は「必ず使う」を選びます。</>,
            <>内容を確認し、「このプランで確定」を押します。メッシュ統合とアトラス化もプランに合わせて設定され、アップロード時だけコピーのマテリアルを調整します。</>,
            <>「すぐ調べる」とプレビューで、数値と見た目を確認します。必要に応じて「計画を作り直す」で見直してください。</>,
          ]} />
          <h3>プランに表示される3段階</h3>
          <ul className={styles.featureList}>
            <li><strong>見た目は変わりません</strong><span>メッシュの統合、無効な機能に残っているテクスチャの除去、設定が同じマテリアルのアトラス化を使います。</span></li>
            <li><strong>少し変わります</strong><span>設定が近いマテリアルのアトラス化や、1倍に近いテクスチャの繰り返しを1倍に揃える方法を使います。</span></li>
            <li><strong>見た目が変わります</strong><span>FakeShadow など同じ面に重ねて描く追加マテリアルや、布目のノーマルマップなど繰り返しの大きいテクスチャを使う機能を外す場合があります。影や質感の変化を確認してください。</span></li>
          </ul>
          <p>元のマテリアルは変更しません。アニメーションで差し替えたり値を変更したりするマテリアル、Modular Avatar など他のツールが参照しているマテリアルは調整しません。</p>
          <Note>顔のマテリアル、シェーダー・描き方・使用機能が異なるマテリアルはまとめられず、目標に届かない場合もあります。その場合は理由と、「脱がない衣装」にした場合の追加削減数を表示します。この設定で服を消せなくなることがあるため、衣装の切り替えを使うか確認してください。</Note>
        </Section>
        <Section id="meshia" label="MESHIA INTEGRATION" title="ポリゴン数も、目標に合わせる。">
          <p>Meshia Mesh Simplification が導入済みなら、「目標ランク」タブからポリゴン数を減らせます。アバター全体用の機能には Modular Avatar も必要です。</p>
          <Steps items={[
            <>VCC / ALCOM に <a href="https://ramtype0.github.io/VpmRepository/" target="_blank" rel="noopener noreferrer">Meshia の VPM リポジトリ</a>を追加し、Meshia Mesh Simplification を導入します。</>,
            <>「Meshia で ○○ ポリゴンまで減らす」を押します。アバター直下に Cascading Avatar Mesh Simplifier を追加し、目標上限の1%下を狙ってメッシュごとの目標を配分します。</>,
            <>「すぐ調べる」で処理後の結果を確認します。隠れメッシュの削除や NDMF 処理で目標からずれた場合は、「この結果で合わせ直す」で補正できます。</>,
          ]} />
          <h3>見た目を保つための配分</h3>
          <p>初期設定では、面積に対してポリゴンが多い靴や小物などから多く減らし、髪と体は多めに残します。顔は元の半分以上、小さいアクセサリーは20%以上残します。Meshia で「固定」にしたものは減らしません。</p>
          <p>Meshia 側で調整した比率を維持したい場合は、「Meshia で決めた割合のまま合計だけ合わせる」をオンにします。非表示の衣装もポリゴン数に含まれるため、削減対象になります。</p>
          <h3>服の突き抜け対策</h3>
          <p>初期設定でオンの対策では、アップロード時だけ、服のすぐ下にある体を少し内側へ寄せます。元の20%以上を残すメッシュは、面の裏返りを抑える設定も行います。髪・衣装・肌の見た目はプレビューでも確認してください。</p>
          <Checkpoint>先に隠れメッシュを削除すると、その分のポリゴンを髪や衣装に回せます。PC と Quest / iOS の目標は別々に保存し、アップロード時に対象環境へ合わせて配分します。</Checkpoint>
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
          <Note>この「テクスチャ」タブの目標ランクは、テクスチャメモリについての目標です。「目標ランク」タブの削減プランとは別に設定します。ほかの項目が原因で、総合ランクが上がらない場合もあります。</Note>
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
          <p>通常は、トグルで脱げる衣装・PhysBone で揺れる部分・透ける部分を、安全のため「隠す側」に数えません。設定は Mesh Trimmer コンポーネントに保存され、元のメッシュファイルは変更しません。</p>
          <p>削除対象の体メッシュは、腰・背骨・胸・腕・脚を広く覆うメッシュから自動で選びます。衣装がボーンの直下にあるアバターでも、靴や上着より体を選ぶようにしています。</p>
          <h3>脱がない衣装の下も削除する</h3>
          <p>「脱がない衣装（脱げる服の下の体も消す）」をオンにすると、Exメニューで脱げる服も常時着用として扱い、その下の体も消します。「目標ランク」タブの Meshia の案内からも設定できます。</p>
          <Note>この設定で体の面を削除したあとに服を脱ぐと、体に穴が見えます。また、AAO のメッシュ統合で同じ設定を使うと、現在着ている服の表示切り替えが使えなくなります。衣装を切り替えて使う場合は、設定を見直してください。</Note>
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
            ["軽量化したのにランクが変わらない", "総合ランク以外に、各項目のランクを見てください。「目標ランク」タブでは不足する項目と対処を確認できます。テクスチャ軽量化・隠れメッシュの削除・AAO・Meshia の案内を組み合わせてください。"],
            ["削減プランを作っただけで削除される？", "確定するまでは削除しません。確定後もシーンのアバターは変更せず、アップロード時だけ反映します。v1.2.0 では、確定後に PhysBone などの構成が変わると、その削減プランを使わず警告を出します。「目標ランク」で確定し直してください。"],
            ["v1.1.1 で確定したプランを、そのまま使える？", "v1.2.0 では再確定が必要です。「目標ランク」タブで候補を確認し、残したいものを「守る」に指定したうえで確定し直してください。"],
            ["メッシュがまとめられない・VRCFury で使う部分が残る", "v1.2.0 では、VRCFury の Toggle・Full Controller・Armature Link などで操作するメッシュは保護し、統合しません。顔・Cloth・重複する切り替えなども対象外となり、画面に理由を表示します。"],
            ["マテリアルスロットが目標まで減らない", "「マテリアルスロットの削減プラン」の理由と、採用する方法を確認してください。顔やシェーダー・描き方・使用機能の異なるものなどはまとめられず、目標に届かない場合もあります。見た目が変わる方法を使う場合は、プレビューで確認してください。"],
            ["服を脱ぐと体に穴が見える・服が消せない", "「脱がない衣装」の設定を確認してください。隠れメッシュ削除では服の下の体も消し、AAO のメッシュ統合では現在着ている服を常時表示としてまとめます。切り替えが必要な衣装では、この設定を見直してください。"],
            ["Meshia の削減結果が目標からずれる", "隠れメッシュの削除や NDMF の処理で数が増減する場合があります。「すぐ調べる」で確認し、「この結果で合わせ直す」を使って補正できます。"],
            ["別の環境を選ぶと、結果が違う", "ビルドターゲットと違う環境の簡易チェックは目安です。対象の環境へ切り替え、ビルドして確認してください。"],
            ["プレビューで揺れものやメニューが動かない", "編集中のプレビューでは PhysBone・表情・メニューは動きません。プレビューの仕様です。"],
          ].map(([q, a]) => <details key={q} className={styles.detail}><summary>{q}</summary><div><p>{a}</p></div></details>)}
        </Section>
        <Section id="updates" label="VERSION NOTES" title="バージョン・更新履歴">
          <p>この説明書は <strong>{VERSION}</strong> の実装・同梱説明書をもとにしています。操作画像には旧版の画面を含みます。v1.1.1 以降は「目標ランク」タブがあり、v1.2.0 ではマテリアルスロットの削減プランが加わっています。</p>
          <h3>v1.2.0</h3>
          <ul className={styles.featureList}>
            <li><strong>マテリアルスロットの削減プラン</strong><span>見た目への影響が小さい方法から順に選び、目標のスロット数を目指すプランを追加しました。</span></li>
            <li><strong>確定後の構成変更を検知</strong><span>PhysBone などの構成が変わった場合は確定済みの削減プランを使わず、警告を表示します。v1.1.1 のプランは再確定が必要です。</span></li>
            <li><strong>VRCFury で操作するメッシュを保護</strong><span>切り替えや操作に使うメッシュを統合対象から外しました。</span></li>
            <li><strong>AAO・アトラス化の改善</strong><span>Trace and Optimize の追加を選べるようにし、無効な機能のテクスチャが残る場合のアトラス化に対応。「まとめない」とテクスチャ軽量化を併用したときの不具合を修正しました。</span></li>
          </ul>
          <p className={styles.inlineHelp}>新しい手順は <a href="#material-slots">マテリアルスロットの削減プラン</a>、更新後の再確定は <a href="#rank">目標ランク</a>をご確認ください。</p>
          <h3>v1.1.1</h3><ul className={styles.featureList}><li><strong>目標ランクと削減プラン</strong><span>PhysBone・Contact・パーティクルなどの削減候補を作り、確認・確定後にアップロード時だけ反映する機能を追加しました。</span></li><li><strong>Meshia との連携</strong><span>目標ランクに合わせたポリゴン削減、見た目優先の配分、結果を使った合わせ直しに対応しました。</span></li><li><strong>AAO による統合</strong><span>Merge Skinned Mesh でメッシュをまとめ、マテリアルスロットも削減できます。脱がない衣装の設定と、テクスチャのアトラス化にも対応しました。</span></li></ul><p className={styles.inlineHelp}>使い方は <a href="#rank">目標ランク</a>・<a href="#merge">AAO連携</a>・<a href="#meshia">Meshia連携</a>をご確認ください。</p><h3>v1.0.1</h3><ul className={styles.featureList}><li><strong>アニメーションで切り替わる画像も計算</strong><span>テクスチャメモリに、切り替え先のマテリアルの画像を含めるようにしました。</span></li><li><strong>透ける衣装の判定を改善</strong><span>レースなどの細かな透かしを持つ服を「隠す側」と判定しにくくし、lilToon のアルファマスクにも対応しました。</span></li><li><strong>透かしの模様を保護</strong><span>テクスチャ軽量化で、細かな透かしがつぶれる手前で縮小を止めるようにしました。</span></li></ul><p>v1.0.0：初版。</p>
        </Section>
        <Section id="contact" label="SUPPORT" title="利用条件・お問い合わせ">
          <p>本ツールの改変と商用利用は可能です。本ツール本体および改変版の再配布・再販売は禁止します。</p><p>お問い合わせには、Unity・アップロード前チェック・VRChat SDK のバージョン、調べた環境、実行した操作、画面や Console のエラー内容を添えてください。</p><div className={styles.contactLinks}><a href="https://k713shino.booth.pm/" target="_blank" rel="noopener noreferrer">BOOTH で問い合わせる ↗</a><a href="https://x.com/k713shino" target="_blank" rel="noopener noreferrer">X @k713shino ↗</a></div>
        </Section>
      </div>
      <footer className={styles.pageFooter}><span>ShinoTools</span><p>アップロード前のひと手間を、Unity の中で。</p><Link href="/vrchat">← VRChat ページへ</Link></footer>
    </div>
  </article>;
}
