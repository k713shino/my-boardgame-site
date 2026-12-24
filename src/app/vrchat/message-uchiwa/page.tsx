import Image from "next/image";
import Link from "next/link";
import main from "./00_main.png";
import custom from "./01_custom.png";
import avatar from "./03_avatar.png";
import world from "./04_world.png";

export const metadata = {
  title: "応援うちわセット 取扱説明書",
  description: "ShinoProps 応援うちわのアバターへの導入、ワールドへの設置、表裏の絵柄と飛ばす文字の編集方法を紹介します。",
};

const sections = [
  {
    id: "avatar", title: "アバター版", image: avatar, alt: "アバターに応援うちわを持たせた例",
    intro: "VRChat SDK3 Avatars 3.7.0 以上、Modular Avatar 1.12 以上、lilToon 1.8 以上を用意します。",
    steps: [
      "アバター版の unitypackage をインポートして、Hierarchy でアバターを選択します。",
      "Tools → ShinoProps → 応援うちわ で右手・左手・両手から持ち方を選び、再生モードで位置を確認してアップロードします。",
      "Expression メニューの「応援うちわ」で表示をオンにし、「いろ」「あかるさ」「飛ばす文字」を選んであおぎます。両手に持つと2本とも同じ色と動きになります。",
    ],
  },
  {
    id: "world", title: "ワールド版", image: world, alt: "ワールドに並べた応援うちわとスタンド",
    intro: "VRChat SDK3 Worlds 3.7.0 以上（UdonSharp 入り）と lilToon 1.5 以上を用意します。",
    steps: [
      "ワールド版の unitypackage をインポートして、Tools → ShinoProps → 応援うちわ → 設置ウィンドウ を開きます。",
      "本数（1〜20本）と粒の量を選び、「新しくシーンに置く」を押します。セットを選択すると、一覧で1本ずつ絵柄・はじめの色・はじめの文字を指定できます。位置を決めてアップロードします。",
      "うちわを持ってトリガーを短く押すと色が、長押しすると飛ばす文字が切り替わります。色と文字は全員に同期され、手を離して3分後にスタンドに戻ります。",
    ],
  },
  {
    id: "custom", title: "絵柄と文字の編集", image: custom, alt: "表裏の文字や画像を変えたうちわの作例",
    intro: "両版とも Tools → ShinoProps → 応援うちわ → 面と文字を編集 を開きます。文字の描画には Windows のフォントを使います。",
    steps: [
      "「おもて」「うら」それぞれに文字・画像・無地を指定します。文字は1行4文字で2行ほどが目安です。画像は中央が正方形に切り抜かれます。",
      "「あおぐと飛ぶ文字」に、推しの名前や応援の言葉を7種類、各8文字程度で入力します。ワールド版では全てのうちわでこの7種類を共有します。",
      "「作り直す」を押して反映します。初期状態に戻すときは「はじめの内容に戻す」を押してから「作り直す」を選びます。",
    ],
  },
];

export default function MessageUchiwaPage() {
  return (
    <article className="space-y-10 leading-8">
      <header className="space-y-4">
        <Link className="text-muted text-sm hover:underline" href="/vrchat#tools-props">← Props 一覧</Link>
        <p className="text-muted text-xs font-bold tracking-widest">ShinoProps　/　両版 v1.0.0</p>
        <h1 className="text-3xl font-bold sm:text-4xl">応援うちわセット</h1>
        <p>12色から推し色を選んであおぐと、「LOVE♡」「がんばれ！」などの文字が前へ飛びます。PC版 VRChat 専用で、Quest（Android）・iOS には対応していません。</p>
        <nav className="flex flex-wrap gap-2" aria-label="説明書の目次">
          {sections.map(({ id, title }) => (
            <a key={id} href={`#${id}`} className="surface-card rounded-full px-4 py-2 text-sm hover:underline">{title}</a>
          ))}
        </nav>
        <Image src={main} alt="ShinoProps 応援うちわセット" priority sizes="(max-width: 896px) 100vw, 896px" className="w-full rounded-3xl" />
      </header>
      {sections.map(({ id, title, image, alt, intro, steps }) => (
        <section key={id} id={id} className="scroll-mt-6 space-y-4">
          <h2 className="text-2xl font-bold">{title}</h2>
          <p className="text-muted text-sm">{intro}</p>
          <div className="grid items-start gap-6 md:grid-cols-2">
            <Image src={image} alt={alt} sizes="(max-width: 767px) 100vw, 436px" className="w-full rounded-2xl" />
            <ol className="list-decimal space-y-3 pl-5 text-sm leading-7 marker:font-bold">
              {steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </div>
        </section>
      ))}
      <details className="surface-card rounded-xl p-5">
        <summary className="cursor-pointer font-bold">あおいでも文字が見えないときは？</summary>
        <p className="mt-3">「きらきらだけ」や「なし」から文字に切り替え、手を振ってみてください。歩くだけでは文字は飛びません。他の人に見えない場合は、相手の Safety 設定でパーティクルが制限されている可能性があります。</p>
      </details>
      <Link className="underline underline-offset-4" href="/vrchat/baby-bottle-penlight">哺乳瓶型ペンライトの使い方 →</Link>
    </article>
  );
}
