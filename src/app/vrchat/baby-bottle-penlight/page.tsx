import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import colors from "../../../../public/images/vrchat/baby-bottle-penlight/colors.webp";
import message from "../../../../public/images/vrchat/baby-bottle-penlight/message.webp";
import models from "../../../../public/images/vrchat/baby-bottle-penlight/models.webp";
import bottle from "../../../../public/images/vrchat/baby-bottle-penlight/bottle.webp";
import tablet from "../../../../public/images/vrchat/baby-bottle-penlight/tablet.webp";
import stand from "../../../../public/images/vrchat/baby-bottle-penlight/stand.webp";
import world from "../../../../public/images/vrchat/baby-bottle-penlight/world.webp";

const title = "哺乳瓶型ペンライト";
const description = "VRChatで使える12色の哺乳瓶型ペンライト。振ると光の軌跡にメッセージが浮かびます。アバター版とワールド版の導入・操作ガイド。";
const url = "/vrchat/baby-bottle-penlight";
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images: ["/images/vrchat/baby-bottle-penlight/colors.webp"] },
};

function Photo({ src, alt }: { src: typeof colors; alt: string }) {
  return (
    <figure>
      <a href={src.src} target="_blank" rel="noopener noreferrer" aria-label={alt + "（拡大表示）"}>
        <Image src={src} alt={alt} className="w-full rounded-2xl" sizes="(max-width: 768px) 95vw, 480px" />
      </a>
      <figcaption className="mt-2 text-center text-sm opacity-80">{alt}</figcaption>
    </figure>
  );
}

export default function PenlightPage() {
  return (
    <article className="mx-auto max-w-5xl space-y-12 px-4 py-8 leading-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:text-lg [&_h3]:font-bold [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6">
      <div>
        <Link className="underline underline-offset-4" href="/vrchat">← VRChat</Link>
        <header className="mt-5 overflow-hidden rounded-3xl bg-[#0d0c14] pt-10 text-center text-white">
          <p className="text-xs font-bold tracking-widest text-pink-200">ShinoProps　/　VRChat</p>
          <h1 className="my-5 text-2xl font-bold sm:text-5xl">{title}</h1>
          <p className="px-4">12色から推し色を選んで、空中に「すき♡」を描こう。</p>
          <nav className="mt-6 flex flex-wrap justify-center gap-3 text-sm font-bold">
            <a className="rounded-full bg-pink-200 px-5 py-3 text-black" href="#avatar">アバター版 ↓</a>
            <a className="rounded-full bg-cyan-100 px-5 py-3 text-black" href="#world">ワールド版 ↓</a>
          </nav>
          <Image src={colors} alt="ミルクからラベンダーまで12色に光る哺乳瓶型ペンライト" priority sizes="(max-width: 1024px) 100vw, 992px" className="w-full" />
        </header>
      </div>
      <section className="grid items-center gap-6 md:grid-cols-2">
        <Photo src={message} alt="ピンクの光に沿って浮かぶ「すき♡」" />
        <div className="space-y-4">
          <h2>ひと振りで、気持ちを伝える</h2>
          <p>「ありがとう」「がんばれ」など7つの言葉から選んで手を振ると、文字が浮かんでふわっと消えます。文字の色もペンライトとおそろいです。</p>
          <p>「光の軌跡」なら、手の動きがそのまま光の線に。大きくハートを描いてみてください。</p>
        </div>
      </section>
      <section id="avatar" className="scroll-mt-24 space-y-5 border-t pt-8">
        <h2>アバター版　<small>v1.3.2</small></h2>
        <p>v1.3.2 では、メニュー名が「Menu」と表示される問題と、ボトルの中でゆらぐ光が消える問題を修正しました。</p>
        <p>PC版 VRChat 専用です。Quest（Android）・iOS には対応していません。</p>
        <p>VRChat SDK3 Avatars 3.7.0以上、Modular Avatar 1.12以上、lilToon 1.8以上を用意します。</p>
        <ol>
          <li>アバター版の unitypackage を Unity にインポートし、Hierarchy でアバターを選びます。</li>
          <li>Tools → ShinoProps → 哺乳瓶ペンライト から「選択中のアバターに追加」を選びます。右手・左手・両手から選べます。両手のときは2本が同じ色で光ります。</li>
          <li>再生モードで持ち位置を確認してからアップロードします。編集画面ではまだ手元に移動しません。</li>
          <li>Expression メニューの「哺乳瓶ペンライト」で点灯。「いろ」「あかるさ」「点滅」を調整し、「特殊モード」で好きな言葉を選びます。</li>
        </ol>
        <aside className="rounded-2xl bg-pink-400/10 p-5">
          <h3>推しの名前を入れるには</h3>
          <p>Windows 版 Unity で Tools → ShinoProps → 哺乳瓶ペンライト → メッセージを編集 を開きます。「◯◯LOVE♡」を書き換えて「作り直す」を押すと、メニュー名とアイコンも更新されます。長さは10文字程度がおすすめです。</p>
        </aside>
        <h3>形を変えて楽しむ</h3>
        <p>同じ Tools メニューの「形を差し替える」で、ペンライト型・ボトル型・自分の FBX を選べます。色や特殊モードの設定はそのまま使えます。</p>
        <div className="grid grid-cols-2 items-center gap-4">
          <Photo src={models} alt="ペンライト型とボトル型" />
          <Photo src={bottle} alt="ボトル型は瓶底を前にして持ちます" />
        </div>
      </section>
      <section id="world" className="scroll-mt-24 space-y-5 border-t pt-8">
        <h2>ワールド版　<small>v1.2.1</small></h2>
        <p>PC向けのワールド用です。v1.2.1 では利用規約にワールドでの利用について追記し、対応環境の表記を見直しました。</p>
        <div className="surface-card rounded-2xl p-5">
          <h3>以前のバージョンから更新する場合</h3>
          <p>新版をインポートしたら、シーン内の既存セットを選びます。設置ウィンドウで設定を確認し、「選択中のセットを、この設定で作り直す」を押してください。</p>
        </div>
        <p>VRChat SDK3 Worlds 3.7.0以上（UdonSharp 入り）と lilToon 1.5以上を用意します。</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Photo src={stand} alt="ひな壇に並べたペンライトと操作用タブレット" />
          <Photo src={world} alt="ボトル型を色違いで並べた設置例" />
        </div>
        <ol>
          <li>ワールド版の unitypackage をインポートし、Tools → ShinoProps → 哺乳瓶ペンライト（ワールド）→ 設置ウィンドウ を開きます。</li>
          <li>本数（4〜40本）と「みんな」を操作できる人を選び、「新しくシーンに置く」を押します。位置を調整してワールドをアップロードします。</li>
          <li>ワールドで手に取ったら、トリガーを短く押すと次の色に、長押しすると点灯・消灯が切り替わります。</li>
        </ol>
        <div className="grid items-center gap-6 md:grid-cols-2">
          <Photo src={tablet} alt="色・明るさ・点滅・メッセージを選ぶタブレット" />
          <div className="space-y-4">
            <h3>会場の色を一斉に変える</h3>
            <p>タブレット右上の「みんな」を選んで、曲に合わせて色をタップ。ワールド内のペンライトが一斉に同じ色に変わります。</p>
            <p>「じぶん」は最後に持った1本が対象です。まだ持っていない場合は一番近い1本を操作します。</p>
            <p>「みんなの操作はロック中」と表示された場合は、設置時の操作権限とインスタンスマスターの設定を確認してください。</p>
          </div>
        </div>
      </section>
      <footer className="flex flex-wrap justify-between gap-4 border-t pt-6 underline underline-offset-4">
        <Link href="/vrchat#tools-props">← Props 一覧</Link>
        <Link href="/vrchat/message-uchiwa">応援うちわセットの使い方 →</Link>
        <a href="https://k713shino.booth.pm/">BOOTH で問い合わせる ↗</a>
      </footer>
    </article>
  );
}
