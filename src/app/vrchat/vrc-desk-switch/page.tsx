import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { GuideToc } from "@/components/tool-guide/GuideToc";
import styles from "@/components/tool-guide/ToolGuide.module.css";
import local from "./page.module.css";

const title = "VRC Desk Switch 説明書";
const description = "VRChat に入ったまま、VR と PC 作業のマイクを切り替える方法。VB-CABLE のインストール、スピーカーの設定、OSC でのポーズ連動を解説します。";
const url = "/vrchat/vrc-desk-switch";
const icon = "/images/vrchat/vrc-desk-switch.png";
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images: [icon] },
};

const toc = [
  { title: "初期設定", links: [["install", "アプリの準備"], ["cable", "VB-CABLE のインストール"], ["mic", "マイクと VRChat の設定"]] },
  { title: "使い方", links: [["switch", "VR とデスクの切り替え"], ["speaker", "PC でも音を聞く"], ["pose", "「VR外し中」のポーズ"]] },
  { title: "困ったとき", links: [["faq", "音やポーズのトラブル"], ["default", "VB-CABLE を使わない場合"]] },
];

function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return <section id={id} className={styles.section}><p className={styles.eyebrow}>{label}</p><h2>{title}</h2>{children}</section>;
}

function Steps({ items }: { items: ReactNode[] }) {
  return <ol className={styles.steps}>{items.map((item, i) => <li key={i}><span aria-hidden="true">{i + 1}</span><div>{item}</div></li>)}</ol>;
}

export default function DeskSwitchGuide() {
  return <article className={`${styles.page} ${local.guide}`}>
    <GuideToc groups={toc} label="VRC Desk Switch 説明書の目次" />
    <div className={styles.pageContent}>
      <div className={styles.breadcrumb}><Link href="/vrchat">VRChat</Link><span>/</span>VRC Desk Switch</div>
      <header className={styles.hero}>
        <div className={styles.heroTop}><Image src={icon} alt="" width={42} height={42} />Windows アプリ for VRChat</div>
        <p className={styles.edition}>USER GUIDE <span>v0.1.0</span></p>
        <h1>VRC Desk Switch</h1>
        <p className={styles.tagline}>VR を外しても、<br /><mark>会話はそのまま。</mark></p>
        <p className={styles.heroLead}>Ctrl + Alt + D で、ヘッドセットから PC のマイクへ。<br />もう一度押すと、VR のマイクに戻ります。</p>
        <div className={styles.heroActions}><a className={styles.primary} href="#install">初期設定を始める ↓</a><a className={styles.secondary} href="#cable">VB-CABLE の導入 ↓</a></div>
      </header>
      <div className={styles.body}>
        <Section id="install" label="01 / SETUP" title="アプリを準備する">
          <p>Windows（x64）で配布ファイルの「VRC Desk Switch_0.1.0_x64-setup.exe」を実行し、画面に沿ってインストールします。VR ヘッドセット（HMD）と PC 用マイクを用意してください。</p>
          <h3>マイクを切り替えるしくみ</h3>
          <p>おすすめの「仮想ケーブルへ中継」では、アプリが選んだマイクの音を VB-CABLE に流します。VRChat 側のマイクは一度設定すれば固定できます。</p>
          <div className={local.route}>
            <div>使うマイク<strong>VR または PC</strong></div><span aria-hidden="true">→</span>
            <div>アプリの流し先<strong>CABLE Input</strong></div><span aria-hidden="true">→</span>
            <div>VRChat のマイク<strong>CABLE Output</strong></div>
          </div>
          <p className={styles.inlineHelp}>導入済みなら<a href="#mic">マイク設定へ</a>。ドライバーを追加しない場合は<a href="#default">Windows の既定マイク方式</a>を使えます。</p>
        </Section>
        <Section id="cable" label="02 / VB-CABLE" title="VB-CABLE をインストールする">
          <Steps items={[
            <span key="download"><a href="https://vb-audio.com/Cable/" target="_blank" rel="noopener noreferrer">VB-Audio 公式サイト ↗</a> を開き、「VB-CABLE Virtual Audio Device」の Windows 用「New Package」（VBCABLE_Driver_Pack…zip）をダウンロードします。通常版のケーブル 1 本で足ります。</span>,
            "ダウンロードした ZIP を右クリックし、「すべて展開」を選びます。展開先のフォルダーを開きます。",
            "64 ビット用のセットアップ（VBCABLE_Setup_x64.exe）を右クリックし、「管理者として実行」を選びます。",
            "「Install Driver」を押し、Windows の確認画面でインストールを許可します。完了したら作業を保存し、PC を再起動します。",
            "Windows の「設定」→「システム」→「サウンド」を開き、出力の一覧に CABLE Input、入力の一覧に CABLE Output があることを確認します。",
          ]} />
          <aside className={styles.note}>再起動後に PC の音が聞こえない場合は、Windows の出力先を確認してください。CABLE Input に変わっていたら、普段使うスピーカーやヘッドホンに戻します。</aside>
        </Section>
        <Section id="mic" label="03 / MICROPHONE" title="2 本のマイクを登録する">
          <Steps items={[
            "HMD を PC に接続してアプリを開きます。「マイクを切り替える」をオンにし、「仮想ケーブルへ中継（おすすめ）」を選びます。",
            "「VR のときのマイク」に HMD のマイクを選びます。下の一覧を参考にしてください。",
            "「デスク（PC 作業）のときのマイク」に PC で話すときのマイクを選びます。",
            "「流し先（仮想ケーブル）」は「自動」のまま、CABLE Input が表示されることを確認します。",
            <span key="vrc">VRChat の音声設定を開き、マイクを <strong>CABLE Output (VB-Audio Virtual Cable)</strong> に固定します。System Default を選んでいる場合はここで変更します。</span>,
          ]} />
          <dl className={styles.specs}>
            <div><dt>Virtual Desktop</dt><dd>名前に「Virtual Desktop Audio」が付いたマイク</dd></div>
            <div><dt>Quest ＋ Air Link</dt><dd>Headset Microphone (Oculus Virtual Audio Device)</dd></div>
          </dl>
        </Section>
        <Section id="switch" label="04 / SWITCH" title="VR とデスクを切り替える">
          <p>VR モードで話し、アプリの「中継中」の下にあるバーを確認します。次に <strong>Ctrl + Alt + D</strong> を押すか、「VR を外して PC 作業する」をクリックして、PC のマイクに向かって話します。</p>
          <div className={styles.checkpoint}><strong>切り替えの確認</strong><p>両方のモードで、選んだマイクに話しかけたときにアプリと VRChat の音量メーターが動けば設定完了です。「VR に戻る」か同じキーで元に戻せます。</p></div>
          <p>キーを変えるには「ショートカット」欄をクリックし、Ctrl・Alt・Shift のいずれかと使いたいキーを同時に押します。画面を × で閉じても常駐します。終了するときはタスクトレイのアイコンを右クリックして「終了」を選びます。</p>
        </Section>
        <Section id="speaker" label="OPTION / SPEAKER" title="デスクの間だけ PC でも音を聞く">
          <Steps items={[
            "VRChat の出力先は VR 側にしたまま、「スピーカー」で「デスクモードの間、VR の音を PC のスピーカーにも流す」をオンにします。",
            "「VR のとき音が出ているデバイス」に VRChat の出力先を、「デスクのとき聞くスピーカー／ヘッドホン」に PC 側の機器を選びます。",
            "デスクに切り替え、音が鳴ると「PC へ流し中」のバーが動くことを確認します。HMD からも音は出たままです。VR に戻ると PC への中継が止まります。",
          ]} />
        </Section>
        <Section id="pose" label="OPTION / OSC" title="アバターに「VR外し中」と表示する">
          <p>マイクだけ使う場合は、この設定を省略できます。連動させると、デスクモード中は頭上に札が出て、正座でノート PC を操作するポーズになります。ポーズ中は移動が止まります。</p>
          <Steps items={[
            "Modular Avatar を導入した Unity プロジェクトに ShinoProps_DeskSwitch.unitypackage をインポートします。",
            "同梱のプレハブをアバター直下にドラッグし、アバターをアップロードして VRChat で着替えます。",
            "VRChat のアクションメニュー → オプション → OSC で「有効」にします。",
            "アプリの「アバターのポーズ（OSC）」で「アバターに知らせる」をオンにします。標準のパラメーター名は ShinoDeskMode、ポートは 9000 です。",
            "「ポーズ ON を送る」で札とポーズを確認し、「OFF を送る」で解除します。",
          ]} />
        </Section>
        <Section id="faq" label="FAQ" title="困ったとき">
          <h3>CABLE Input が見つからない</h3>
          <p>ドライバーの導入後に PC を再起動し、アプリを開き直します。Windows のサウンド設定で出力の一覧にも表示されない場合は、ZIP を展開して管理者として実行したか確認してください。</p>
          <h3>HMD のマイクが一覧にない</h3>
          <p>HMD を接続してから「マイクの一覧を読み直す」を押します。中継方式では一度選ぶと名前を記憶し、再接続時に自動で中継を始めます。</p>
          <h3>アプリのバーは動くのに声が届かない</h3>
          <p>VRChat 側のマイクが CABLE Output になっているか、ミュートが解除されているか確認します。アプリの流し先には CABLE Input を使います。</p>
          <h3>ポーズが変わらない</h3>
          <p>Expressions メニューの「VR外し中」を手動で切り替えます。動く場合は OSC の有効化とパラメーター名・ポートを、項目がない場合はプレハブの配置と着用中のアバターを確認します。</p>
        </Section>
        <Section id="default" label="ALTERNATIVE" title="VB-CABLE を使わない場合">
          <p>「マイクを切り替える」をオンにして「Windows の既定マイク」を選び、VR 用とデスク用のマイクを登録します。VRChat のマイクは「System Default」にします。</p>
          <aside className={styles.note}>Windows の通常用・通信用の既定マイクが変わるため、ほかの通話アプリにも影響します。起動中の VRChat に切り替えが反映されない場合は、仮想ケーブルへの中継をお試しください。</aside>
          <p className={styles.inlineHelp}><a href="#cable">VB-CABLE の導入手順に戻る ↑</a></p>
        </Section>
      </div>
    </div>
  </article>;
}
