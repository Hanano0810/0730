// このサイトは「1人のため」のサイトです。
// ここを書きかえるだけで中身が変わります。
// 写真は images フォルダに入れて、"images/ファイル名.jpg" のように書きます（空のままだと灰色の枠が出ます）。
// 「〇〇」や「（ここに…）」のところは、まだ中身が入っていない部分です。

const SITE = {
  name: "たかとし",            // 呼び名（画面のあちこちに出ます）
  logo: "takatoshi",           // プロフィールページ上のロゴ文字
  team: "26Webチーム",
  color: "#1f6f8b",          // メインの色（封筒のシール・上のメニュー）
  bg: "#b6c3c8",             // 背景の色

  // ミニゲーム（みんな共通の「つなげて消す」パズル）。30秒あそぶと手紙がひらきます
  game: {
    title: `同じどうぶつをつなげて消そう！
30秒でハイスコアをめざしてね`,
  },

  // 手紙
  letter: {
    to: "たかとしへ",
    body: `（ここにたかとしへの手紙を書く）`,
    from: "はなのより",
  },

  // 「〇〇を知る」を押すと出るページ（担当と制作物）
  works: {
    role: `新歓サイト制作
早稲田祭2026公式サイト制作
会計担当`,
    items: [
      // link: "profile" にすると、このサイトのプロフィールページに進みます
      //       ほかのサイトに飛ばしたいときは "https://..." を書きます（空ならタップしても何もしません）
      // image: 制作物のスクリーンショット 例: "images/work-timetable.png"
      { title: "新歓サイトーよくある質問・お問い合わせ", image: "images/work-shinkan-question.webp", link: "https://wasedasai.github.io/26-Shinkan/pages/question.html" },
      { title: "早稲田祭2026公式サイトーお問い合わせ", image: "images/work-official-contact.png", link: "https://wasedasai.net/contact" },
      { title: "早稲田祭2026公式サイトーメッセージ企画", image: "images/work-official-message.png", link: "https://wasedasai.net/message" },
    ],
  },

};
