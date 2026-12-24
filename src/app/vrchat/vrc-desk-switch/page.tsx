import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { GuideToc } from "@/components/tool-guide/GuideToc";
import styles from "@/components/tool-guide/ToolGuide.module.css";
import local from "./page.module.css";
import { deskSwitchVersion } from "./version";

const title = "VRC Desk Switch 説明書";
const description = "VRChat に入ったまま、VR と PC 作業のマイクを切り替える方法。VB-CABLE のインストール、スピーカーの設定、OSC でのポーズ連動、好きなポーズへの変更方法、音声の遅延対策を解説します。";
const url = "/vrchat/vrc-desk-switch";
const icon = "/images/vrchat/vrc-desk-switch.png";
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images: [icon] },
};

const toc = [
  { title: "初期設定", links: [["install", "アプリの準備"], ["cable", "VB-CABLE のインストール"], ["mic", "マイクと VRChat の設定"]] },
  { title: "使い方", links: [["switch", "VR とデスクの切り替え"], ["speaker", "PC でも音を聞く"], ["pose", "「VR外し中」のポーズ"], ["custom-pose", "好きなポーズに変更する"]] },
  { title: "困ったとき", links: [["check", "初回設定のチェックリスト"], ["latency", "声や音が遅れるとき"], ["faq", "音やポーズのトラブル"], ["default", "VB-CABLE を使わない場合"]] },
];

function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return <section id={id} className={styles.section}><p className={styles.eyebrow}>{label}</p><h2>{title}</h2>{children}</section>;
}

function Steps({ items }: { items: ReactNode[] }) {
  return <ol className={styles.steps}>{items.map((item, i) => <li key={i}><span aria-hidden="true">{i + 1}</span><div>{item}</div></li>)}</ol>;
}

const screenshots = {
  vr: [335, "VR モード", "HMD のマイクで話します。"],
  desk: [335, "デスクモード", "PC のマイクで話します。"],
  mic: [1171, "マイクの設定例", "流し先は CABLE Input。声に合わせて下の緑のバーが動くか確認します。"],
  speaker: [788, "スピーカーの設定例", "VR 側と PC 側には別々の機器を選びます。"],
  key: [327, "ショートカット", "初期設定は Ctrl + Alt + D です。"],
  notify: [251, "その他", "切り替え時の Windows 通知はここでオフにできます。"],
  osc: [553, "アバターのポーズ（OSC）", "下のボタンでポーズの開始と解除を試せます。"],
} as const;

function Shot({ name }: { name: keyof typeof screenshots }) {
  const [height, label, caption] = screenshots[name];
  const src = `/images/vrchat/vrc-desk-switch/${name}.png`;
  return (
    <figure className={local.shot}>
      <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`${label}を別タブで拡大`}>
        <Image src={src} alt={label} width={1040} height={height} sizes="(max-width: 600px) 85vw, 500px" />
      </a>
      <figcaption><strong>{label}</strong>{caption}</figcaption>
    </figure>
  );
}

function PoseDiagram({ name, alt }: { name: "copy" | "assign" | "deskpose" | "restore"; alt: string }) {
  const src = `/images/vrchat/vrc-desk-switch/${name}.svg`;
  return (
    <figure className={local.shot}>
      <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`${alt}（別タブで拡大）`}>
        <Image src={src} alt={alt} width={478} height={244} unoptimized />
      </a>
    </figure>
  );
}

export default function DeskSwitchGuide() {
  return <article className={`${styles.page} ${local.guide}`}>
    <GuideToc groups={toc} label="VRC Desk Switch 説明書の目次" />
    <div className={styles.pageContent}>
      <div className={styles.breadcrumb}><Link href="/vrchat">VRChat</Link><span>/</span>VRC Desk Switch</div>
      <header className={styles.hero}>
        <div className={styles.heroTop}><Image src={icon} alt="" width={42} height={42} />Windows アプリ for VRChat</div>
        <p className={styles.edition}>USER GUIDE <span>v{deskSwitchVersion}</span></p>
        <h1>VRC Desk Switch</h1>
        <p className={styles.tagline}>VR を外しても、<br /><mark>会話はそのまま。</mark></p>
        <p className={styles.heroLead}>Ctrl + Alt + D で、ヘッドセットから PC のマイクへ。<br />設定すれば、PC での音声再生と「VR外し中」のポーズも一緒に切り替わります。</p>
        <div className={styles.heroActions}><a className={styles.primary} href="#install">初期設定を始める ↓</a><a className={styles.secondary} href="#cable">VB-CABLE の導入 ↓</a></div>
      </header>
      <div className={styles.body}>
        <Section id="install" label="01 / SETUP" title="アプリを準備する">
          <aside className={styles.note}>
            <strong>旧版から更新する場合</strong>
            <p>v0.1.2 では、起動時に設定画面が開く前にアプリが終了する不具合を修正しました。旧版が起動中なら、タスクトレイのアイコンを右クリックして「終了」を選んでからインストールしてください。</p>
          </aside>
          <p>Windows（x64）で配布ファイルの「<span className="break-all">VRC Desk Switch_{deskSwitchVersion}_x64-setup.exe</span>」を実行し、画面に沿ってインストールします。VR ヘッドセット（HMD）と PC 用マイクを用意してください。</p>
          <p>スタートメニューから「VRC Desk Switch」を起動すると設定画面が開きます。設定は変更するたびに自動保存されます。</p>
          <div className={local.pair}><Shot name="vr" /><Shot name="desk" /></div>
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
            <span key="vrc">VRChat のメインメニュー →「設定（Settings）」→「オーディオ（Audio）」を開き、マイク（Microphone）を <strong>CABLE Output (VB-Audio Virtual Cable)</strong> に固定します。System Default を選んでいる場合はここで変更します。</span>,
          ]} />
          <dl className={styles.specs}>
            <div><dt>Virtual Desktop</dt><dd>名前に「Virtual Desktop Audio」が付いたマイク</dd></div>
            <div><dt>Quest ＋ Air Link</dt><dd>Headset Microphone (Oculus Virtual Audio Device)</dd></div>
          </dl>
          <Shot name="mic" />
        </Section>
        <Section id="switch" label="04 / SWITCH" title="VR とデスクを切り替える">
          <p>VR モードで話し、アプリの「中継中」の下にあるバーを確認します。次に <strong>Ctrl + Alt + D</strong> を押すか、「VR を外して PC 作業する」をクリックして、PC のマイクに向かって話します。</p>
          <div className={styles.checkpoint}><strong>切り替えの確認</strong><p>両方のモードで、選んだマイクに話しかけたときにアプリと VRChat の音量メーターが動けば設定完了です。「VR に戻る」か同じキーで元に戻せます。</p></div>
          <aside className={styles.note}>HMD がスリープしていたら、先にかぶり直して VRChat の画面が見えるまで待ちます。Virtual Desktop や Air Link の接続が戻ってからキーを押してください。</aside>
          <h3>ショートカットと通知</h3>
          <p>VRChat を操作中でも切り替えられます。キーを変えるには「ショートカット」欄をクリックし、Ctrl・Alt・Shift のいずれかと使いたいキーを同時に押します。画面を × で閉じても常駐します。終了するときはタスクトレイのアイコンを右クリックして「終了」を選びます。</p>
          <div className={local.pair}><Shot name="key" /><Shot name="notify" /></div>
        </Section>
        <Section id="speaker" label="OPTION / SPEAKER" title="デスクの間だけ PC でも音を聞く">
          <Steps items={[
            "VRChat の出力先は VR 側にしたまま、「スピーカー」で「デスクモードの間、VR の音を PC のスピーカーにも流す」をオンにします。",
            "「VR のとき音が出ているデバイス」に VRChat の出力先を、「デスクのとき聞くスピーカー／ヘッドホン」に PC 側の機器を選びます。",
            "デスクに切り替え、音が鳴ると「PC へ流し中」のバーが動くことを確認します。HMD からも音は出たままです。VR に戻ると PC への中継が止まります。",
          ]} />
          <p>VR 側の出力先は、Virtual Desktop なら「Virtual Desktop Audio」を含む機器、Quest ＋ Air Link なら「Headphones (Oculus Virtual Audio Device)」などが目印です。</p>
          <Shot name="speaker" />
        </Section>
        <Section id="pose" label="OPTION / OSC" title="アバターに「VR外し中」と表示する">
          <p>マイクだけ使う場合は、この設定を省略できます。連動させると、デスクモード中は頭上に札が出て、初期設定では正座でノート PC を操作するポーズになります。ポーズ中は頭・手・腰・足のトラッキングと移動が止まります。同期パラメーターを 1 bit 使用します。</p>
          <Steps items={[
            "Modular Avatar を導入した Unity プロジェクトに ShinoProps_DeskSwitch.unitypackage をインポートします。",
            <span key="prefab">Project で <code>Assets/ShinoProps/DeskSwitch/ShinoProps_DeskSwitch.prefab</code> を探し、Hierarchy のアバター本体の直下にドラッグします。</span>,
            "アバターをアップロードし、VRChat でそのアバターに着替えます。",
            "VRChat のアクションメニュー → オプション → OSC で「有効」にします。",
            "アプリの「アバターのポーズ（OSC）」で「アバターに知らせる」をオンにします。標準のパラメーター名は ShinoDeskMode、ポートは 9000 です。",
            "「ポーズ ON を送る」で札とポーズを確認し、「OFF を送る」で解除します。",
          ]} />
          <Shot name="osc" />
          <p>アプリを使わずにポーズを試すには、Expressions メニューの「VR外し中」を切り替えます。</p>
        </Section>
        <Section id="custom-pose" label="OPTION / CUSTOM POSE" title="好きなポーズに変更する">
          <p>手持ちの AFK ポーズなど、Humanoid 用のアニメーションを使えます。Unity でプレハブを配置した後、次の手順で差し替えます。</p>
          <p>図では複製したコントローラーを <code>MyDesk_Action</code>、使いたいアニメーションを <code>MyAFK.anim</code> としています。図を押すと別タブで拡大できます。</p>
          <Steps items={[
            <div key="copy">Project で <code>Assets/ShinoProps/DeskSwitch/DeskSwitch_Action.controller</code> を選び、Ctrl + D で複製して別の名前を付けます。元のファイルを直接編集すると、パッケージの再インポートで正座に戻ることがあります。
              <PoseDiagram name="copy" alt="DeskSwitch_Action を Ctrl + D で複製し、MyDesk_Action に改名" />
            </div>,
            <div key="assign">Hierarchy でアバター直下のプレハブを選び、Inspector の「MA Merge Animator」で <strong>Layer Type が Action</strong> の項目を探します。Animator 欄に複製をドラッグし、FX 側はそのままにします。
              <PoseDiagram name="assign" alt="MA Merge Animator の Layer Type が Action の欄に複製を指定。FX はそのまま" />
            </div>,
            <div key="pose">複製したコントローラーをダブルクリックし、Animator の「ShinoDeskSwitch Pose」レイヤーで <code>DeskPose</code> を選択します。Inspector の「Motion」に使いたいアニメーションをドラッグします。
              <PoseDiagram name="deskpose" alt="DeskPose を選び、Motion に MyAFK.anim を設定" />
            </div>,
            <div key="restore"><code>Restore</code> も選択し、「Motion」に<strong>同じアニメーション</strong>を割り当てます。
              <PoseDiagram name="restore" alt="Restore の Motion にも同じ MyAFK.anim を設定" />
            </div>,
            "アバターを再アップロードして着替え、Expressions メニューの「VR外し中」をオン・オフして、ポーズと解除時の動きを確認します。",
          ]} />
          <aside className={styles.note}>ポーズに小物が合わない場合は、アップロード前にプレハブ内で不要な小物を非アクティブにします。ノート PC は <code>LaptopAnchor</code>、頭上の札は <code>SignAnchor</code> です。</aside>
        </Section>
        <Section id="check" label="CHECKLIST" title="初回設定のチェックリスト">
          <div className={local.checklist}>
            {[
              "VB-CABLE のインストール後に PC を再起動した",
              "アプリで VR 用と PC 用のマイクを選び、流し先に CABLE Input が表示された",
              "VRChat で CABLE Output を選び、両モードで声が届いた",
              "スピーカー連動を使う場合、デスクモードで PC からも音が聞こえた",
              "ポーズ連動を使う場合、OSC を有効にしてプレハブ入りのアバターに着替えた",
              "ポーズの ON と OFF を送って、設定したポーズと解除を確認した（ポーズ連動時）",
            ].map(item => <label key={item}><input type="checkbox" /><span>{item}</span></label>)}
          </div>
        </Section>
        <Section id="latency" label="AUDIO / LATENCY" title="声や音が遅れるとき">
          <p>アプリは中継用にためる音声の長さを約 30 ミリ秒（0.03 秒）に保つよう自動調整します。実際に声が届くまでには、VRChat や Virtual Desktop、Bluetooth 機器などの遅延も加わります。</p>
          <Steps items={[
            "PC 側で Bluetooth 機器を使っている場合は、有線のマイクやヘッドホンに替えて、遅れが変わるか確認します。",
            <span key="panel">VB-CABLE 経由のマイク音声がまだ遅れる場合は、インストール時に展開したフォルダーから <code>VBCABLE_ControlPanel.exe</code> を開きます。</span>,
            <span key="latency">「Max Latency」の元の値を控え、少しずつ下げながら声を確認します。音が途切れたら、最後に安定していた値に戻します。</span>,
          ]} />
        </Section>
        <Section id="faq" label="FAQ" title="困ったとき">
          <h3>設定画面を閉じたあと、もう一度開きたい</h3>
          <p>× で閉じてもマイクの中継やショートカットは使えます。スタートメニューからもう一度起動すると、常駐中のアプリの設定画面が開きます。</p>
          <h3>CABLE Input が見つからない</h3>
          <p>ドライバーの導入後に PC を再起動し、アプリを開き直します。Windows のサウンド設定で出力の一覧にも表示されない場合は、ZIP を展開して管理者として実行したか確認してください。</p>
          <h3>HMD のマイクが一覧にない</h3>
          <p>HMD を接続してから「マイクの一覧を読み直す」を押します。中継方式では一度選ぶと名前を記憶し、再接続時に自動で中継を始めます。</p>
          <h3>アプリのバーは動くのに声が届かない</h3>
          <p>VRChat 側のマイクが CABLE Output になっているか、ミュートが解除されているか確認します。アプリの流し先には CABLE Input を使います。</p>
          <h3>デスクで音が聞こえない・音が二重になる</h3>
          <p>VRChat で音を鳴らし、スピーカー欄の緑のバーを確認します。動かなければ VR 側の機器を VRChat の出力先に合わせます。動く場合は PC 側の出力先を確認します。同じ機器を両方に指定すると音がループするので、別の機器を選んでください。</p>
          <h3>ショートカットが効かない</h3>
          <p>新しいショートカットを登録できなかった場合は、元のキーに戻ります。設定画面で現在のキーを確認し、ほかのアプリと重ならない組み合わせを選び直してください。</p>
          <h3>札やノート PC の位置がずれる</h3>
          <p>Unity でプレハブを展開し、札は <code>SignAnchor/SignFront</code>、ノート PC は <code>LaptopAnchor/Laptop</code> の位置を調整してから再度アップロードします。</p>
          <h3>ポーズが変わらない</h3>
          <p>Expressions メニューの「VR外し中」を手動で切り替えます。動く場合は OSC の有効化とパラメーター名・ポートを、項目がない場合はプレハブの配置と着用中のアバターを確認します。</p>
          <p>手動では動き、設定が合っていてもアプリから反応しない場合は、OSC のカスタム設定を控えてから、アクションメニュー →「オプション」→「OSC」→「Reset Config」で設定をリセットし、アバターを着直します。</p>
          <h3>変更したポーズが正座に戻った</h3>
          <p className={styles.inlineHelp}><a href="#custom-pose">ポーズの変更手順</a>に沿って、MA Merge Animator（Action）が複製したコントローラーを参照し、DeskPose と Restore の両方に目的のアニメーションが入っているか確認してください。</p>
          <aside className={styles.note}>解決しない場合は、警告を含むアプリ画面のスクリーンショットと、どの操作で問題が起きたかを添えて、作者の k713shino にお問い合わせください。</aside>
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
