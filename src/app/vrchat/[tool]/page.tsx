import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import main from "../_ogyaImages/00_main.png";
import detail from "../_ogyaImages/01_detail.png";
import { notFound } from "next/navigation";
import { manuals } from "../manuals";

type Props = { params: Promise<{ tool: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return manuals.map(({ slug }) => ({ tool: slug }));
}

async function getManual({ params }: Props) {
  const { tool } = await params;
  return manuals.find(({ slug }) => slug === tool) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { label, desc } = await getManual(props);
  return { title: `${label} 取扱説明書`, description: desc };
}

export default async function ManualPage(props: Props) {
  const manual = await getManual(props);
  return (
    <article className="mx-auto max-w-3xl space-y-8 text-sm leading-7 [overflow-wrap:anywhere] sm:text-base sm:leading-8">
      <Link href="/vrchat#tools" className="text-muted text-sm hover:underline">← VRChat ツール一覧</Link>
      <header className="mt-4 rounded-3xl bg-linear-to-br from-slate-950 to-cyan-950 p-6 text-white sm:p-9">
        <p className="text-xs font-bold tracking-widest text-cyan-200">{manual.status}　/　取扱説明書</p>
        <h1 className="my-3 text-3xl font-bold tracking-tight sm:text-4xl">{manual.label}</h1>
        <p className="text-sm text-cyan-100">{manual.labelJa}</p>
        <p className="mt-5 border-t border-white/20 pt-5">{manual.desc}</p>
      </header>
      {manual.slug === "ogya-babu-set" && (
        <Image src={main} alt="おぎゃばぶセットの哺乳瓶ペンライトとうちわ" sizes="(max-width: 768px) 100vw, 768px" className="w-full rounded-2xl" />
      )}
      <section className="border-l-4 border-cyan-500 pl-5">
        <h2 className="font-bold">はじめる前に</h2>
        <p className="text-muted">{manual.before}</p>
      </section>
      <section>
        <h2 className="mb-4 text-xl font-bold">使い方</h2>
        <ol className="surface-card divide-y divide-(--surface-border) rounded-2xl px-5 sm:px-7">
          {manual.steps.map(([title, body], index) => (
            <li key={title} className="flex gap-4 py-6">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-cyan-500/15 text-sm font-bold">{index + 1}</span>
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="text-muted mt-1">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      {manual.slug === "ogya-babu-set" && (
        <Image src={detail} alt="ペンライトとうちわの発光と文字エフェクトの紹介" sizes="(max-width: 768px) 100vw, 768px" className="w-full rounded-2xl" />
      )}
      <section className="space-y-3">
        <h2 className="text-xl font-bold">よくある質問</h2>
        {manual.tips.map(([title, body]) => (
          <details key={title} className="surface-card rounded-xl px-5">
            <summary className="cursor-pointer py-4 font-semibold">{title}</summary>
            <p className="text-muted pb-5">{body}</p>
          </details>
        ))}
      </section>
    </article>
  );
}
