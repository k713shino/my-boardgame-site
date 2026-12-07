"""Unity の実画面収録に日本語字幕を付け、YouTube 用 MP4 と SRT を書き出す。"""
import argparse
import json
import shutil
import subprocess
from pathlib import Path
import imageio_ffmpeg
from PIL import Image

COURSES = {
    "gradation": ("グラデーション", [
        (29, 33, "「＋ グラデーション」を追加します"),
        (33, 39, "毛先に向かって、別の色が重なります"),
        (39, 45, "毛先の色と、色が変わり始める位置を調整"),
        (45, 53, "ピンクの毛先に。シーンで仕上がりを確認します"),
    ]),
    "mesh": ("メッシュ", [
        (29, 33, "「＋ メッシュ」で、毛束の選択を始めます"),
        (33, 39, "色を変えたい毛束を選びます"),
        (39, 45, "選択を終え、毛束のグラデーションを設定"),
        (45, 53, "選んだ束だけに、ピンクのグラデーション"),
    ]),
    "half": ("ハーフカラー", [
        (29, 33, "「＋ ハーフ」で、右側の色を変えます"),
        (33, 39, "左右はアバター本人から見た向きです"),
        (39, 45, "片側の色、境目の位置、ぼかしを調整"),
        (45, 53, "後ろ姿を見ながら、左右の色のなじみ方を確認"),
    ]),
    "flow": ("光る・流れる", [
        (29, 33, "「③ 光る・動く」で「＋ 毛先へ流れる」"),
        (33, 39, "lilToon の発光で、根元から毛先へ光が流れます"),
        (39, 45, "光の色・強さ・速さ・本数を調整"),
        (45, 53, "水色の光に。動きを見ながら仕上げます"),
    ]),
}
COMMON_START = [
    (0, 4, "髪を選ぶところから、書き出しまで"),
    (4, 10, "① 髪から、チュートリアルのコースを選びます"),
    (10, 17, "髪を指定。同じテクスチャのパーツもまとめて変更"),
    (17, 23, "「1 色から」で、ベースの色を決めます"),
    (23, 29, "「この色にする」で、影からハイライトまで自動作成"),
]
COMMON_END = [
    (53, 56, "ケモ耳・しっぽも、髪とおそろいの色に"),
    (56, 62, "「同じアバターから探す」で、自動で色を合わせます"),
    (62, 66, "「マテリアルを複製して差し替える」をオンに"),
    (66, 70, "「書き出す」で PNG とマテリアルの複製を作成"),
    (70, 78, "できあがり！ 元のテクスチャ・マテリアルはそのまま"),
]

def ass_time(seconds):
    return f"0:{seconds // 60:02d}:{seconds % 60:02d}.00"

def srt_time(seconds):
    return f"00:{seconds // 60:02d}:{seconds % 60:02d},000"

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("directory", type=Path)
    parser.add_argument("--course", choices=COURSES)
    args = parser.parse_args()
    root = args.directory.resolve()
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    fonts = root / "source" / "fonts"
    fonts.mkdir(parents=True, exist_ok=True)
    for name in ["meiryo.ttc", "meiryob.ttc"]:
        if not (fonts / name).exists():
            shutil.copyfile(Path("/mnt/c/Windows/Fonts") / name, fonts / name)
    for slug in ([args.course] if args.course else COURSES):
        title, middle = COURSES[slug]
        captions = COMMON_START + middle + COMMON_END
        ass = root / "source" / f"{slug}.ass"
        header = """[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Meiryo,30,&H00FFFFFF,&H000000FF,&H00181512,&H00181512,-1,0,0,0,100,100,0,0,3,12,0,2,670,30,84,1
Style: Header,Meiryo,26,&H0048EBFF,&H000000FF,&H00181512,&H00181512,-1,0,0,0,100,100,1,0,3,9,0,8,670,30,48,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
        events = [f"Dialogue: 1,0:00:00.00,0:01:18.00,Header,,0,0,0,,カラリスト ｜ {title} チュートリアル"]
        for start, end, text in captions:
            events.append(f"Dialogue: 0,{ass_time(start)},{ass_time(end)},Default,,0,0,0,,{text}")
        ass.write_text(header + "\n".join(events) + "\n", encoding="utf-8-sig")
        (root / f"HairColorist_{slug}_ja.srt").write_text("\n\n".join(f"{i}\n{srt_time(start)} --> {srt_time(end)}\n{text}" for i, (start, end, text) in enumerate(captions, 1)) + "\n", encoding="utf-8")
        output = root / f"HairColorist_{slug}_1080p.mp4"
        subprocess.run([ffmpeg, "-y", "-hide_banner", "-loglevel", "warning", "-i", str(root / f"{slug}_raw.mp4"), "-filter_complex", f"[0:v]split[base][panel];[panel]crop=560:1020:30:30,vflip[fixed];[base][fixed]overlay=30:30,subtitles=filename={ass}:fontsdir={fonts}[out]", "-map", "[out]", "-c:v", "libx264", "-preset", "veryfast", "-threads", "4", "-crf", "19", "-pix_fmt", "yuv420p", "-r", "30", "-movflags", "+faststart", "-an", str(output)], check=True)
        subprocess.run([ffmpeg, "-y", "-hide_banner", "-loglevel", "error", "-ss", "48", "-i", str(output), "-frames:v", "1", str(root / f"{slug}_thumbnail.png")], check=True)
        poster = Path(__file__).resolve().parents[2] / "public" / "images" / "vrchat" / "hair-colorist" / f"tutorial-{slug}.webp"
        poster.parent.mkdir(parents=True, exist_ok=True)
        with Image.open(root / f"{slug}_thumbnail.png") as image:
            image.resize((960, 540), Image.Resampling.LANCZOS).save(poster, quality=85)
        print(json.dumps({"course": slug, "file": str(output), "bytes": output.stat().st_size}, ensure_ascii=False), flush=True)
        description = f"カラリスト｜{title}【髪の選択から書き出しまで】\n\nUnity エディタ拡張「カラリスト」の{title}チュートリアルです。\n髪の選択、ベース色、調整、ケモ耳の色合わせ、PNG とマテリアルの書き出しまでを紹介します。\n\n00:00 はじめに\n00:04 チュートリアル開始\n00:10 髪を選ぶ\n00:17 ベース色を決める\n00:29 {title}を作る\n00:53 ケモ耳・しっぽ\n01:02 書き出し\n01:10 完成\n\n動作環境：Unity 2022.3 / Built-in RP / カラリスト v0.8.0 β\n光る・流れるは lilToon 専用です。\n\n#カラリスト #Unity #VRChat #ShinoTools\n"
        (root / f"{slug}_youtube.txt").write_text(description, encoding="utf-8")

if __name__ == "__main__":
    main()
