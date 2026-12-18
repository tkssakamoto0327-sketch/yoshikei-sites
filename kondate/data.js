/* =========================================================
   ヨシケイキッチン 献立表データ
   ・毎週の更新はこのファイルだけを編集します（index.html は触らない）
   ・weeks に1週分を追加：start はその週の月曜（YYYY-MM-DD）
   ・値は Googleドライブ PDF のファイルID（URLの /d/ と /view の間）
     または サイト内PDF 'pdf/YYYY-MM-DD_コース.pdf'
   ・まだ無いコースは書かない／空文字にすると「準備中」と表示
   ・Excel を出す週は xlsx:{コース:'xlsx/YYYY-MM-DD_xxx.xlsx'} を足す（無いコースはボタンが出ない）
     簡単・超簡単・超簡単プラスは1つのExcel（3シート）なので3コースとも同じファイルを指す
   ・過去の週は自動で非表示になるので、消さなくても大丈夫です
   ========================================================= */
window.KONDATE = {
  recipeUrl: 'https://yoshikei-recipe.pages.dev/',
  courses: [
    { key: 'tezukuri',      name: '手づくりおかず',         color: '#CCFFCC' },
    { key: 'kantan',        name: '簡単おかず',             color: '#FFC000' },
    { key: 'chokantan',     name: '超簡単おかず',           color: '#FF9966' },
    { key: 'volume',        name: 'ボリューム手作りおかず', color: '#FF99CC' },
    { key: 'chokantanplus', name: '超簡単プラス',           color: '#B8CCE4' }
  ],
  weeks: [
    { start: '2026-12-14', files: {
      tezukuri: 'pdf/2026-12-14_tezukuri.pdf',
      kantan: 'pdf/2026-12-14_kantan.pdf',
      chokantan: 'pdf/2026-12-14_chokantan.pdf',
      volume: 'pdf/2026-12-14_volume.pdf',
      chokantanplus: 'pdf/2026-12-14_chokantanplus.pdf' },
      xlsx: {
      tezukuri: 'xlsx/2026-12-14_tezukuri.xlsx',
      kantan: 'xlsx/2026-12-14_kantan.xlsx',
      chokantan: 'xlsx/2026-12-14_kantan.xlsx',
      chokantanplus: 'xlsx/2026-12-14_kantan.xlsx',
      volume: 'xlsx/2026-12-14_volume.xlsx' } },
    { start: '2026-12-21', files: {
      tezukuri: 'pdf/2026-12-21_tezukuri.pdf',
      kantan: 'pdf/2026-12-21_kantan.pdf',
      chokantan: 'pdf/2026-12-21_chokantan.pdf',
      volume: 'pdf/2026-12-21_volume.pdf',
      chokantanplus: 'pdf/2026-12-21_chokantanplus.pdf' },
      xlsx: {
      tezukuri: 'xlsx/2026-12-21_tezukuri.xlsx',
      kantan: 'xlsx/2026-12-21_kantan.xlsx',
      chokantan: 'xlsx/2026-12-21_kantan.xlsx',
      chokantanplus: 'xlsx/2026-12-21_kantan.xlsx',
      volume: 'xlsx/2026-12-21_volume.xlsx' } },
    { start: '2026-12-28', files: {
      tezukuri: 'pdf/2026-12-28_tezukuri.pdf',
      kantan: 'pdf/2026-12-28_kantan.pdf',
      chokantan: 'pdf/2026-12-28_chokantan.pdf',
      volume: 'pdf/2026-12-28_volume.pdf',
      chokantanplus: 'pdf/2026-12-28_chokantanplus.pdf' },
      xlsx: {
      tezukuri: 'xlsx/2026-12-28_tezukuri.xlsx',
      kantan: 'xlsx/2026-12-28_kantan.xlsx',
      chokantan: 'xlsx/2026-12-28_kantan.xlsx',
      chokantanplus: 'xlsx/2026-12-28_kantan.xlsx',
      volume: 'xlsx/2026-12-28_volume.xlsx' } },
    { start: '2027-01-04', files: {
      tezukuri: 'pdf/2027-01-04_tezukuri.pdf',
      kantan: 'pdf/2027-01-04_kantan.pdf',
      chokantan: 'pdf/2027-01-04_chokantan.pdf',
      volume: 'pdf/2027-01-04_volume.pdf',
      chokantanplus: 'pdf/2027-01-04_chokantanplus.pdf' },
      xlsx: {
      tezukuri: 'xlsx/2027-01-04_tezukuri.xlsx',
      kantan: 'xlsx/2027-01-04_kantan.xlsx',
      chokantan: 'xlsx/2027-01-04_kantan.xlsx',
      chokantanplus: 'xlsx/2027-01-04_kantan.xlsx',
      volume: 'xlsx/2027-01-04_volume.xlsx' } },
    { start: '2027-01-11', files: {
      tezukuri: 'pdf/2027-01-11_tezukuri.pdf',
      kantan: 'pdf/2027-01-11_kantan.pdf',
      chokantan: 'pdf/2027-01-11_chokantan.pdf',
      volume: 'pdf/2027-01-11_volume.pdf',
      chokantanplus: 'pdf/2027-01-11_chokantanplus.pdf' },
      xlsx: {
      tezukuri: 'xlsx/2027-01-11_tezukuri.xlsx',
      kantan: 'xlsx/2027-01-11_kantan.xlsx',
      chokantan: 'xlsx/2027-01-11_kantan.xlsx',
      chokantanplus: 'xlsx/2027-01-11_kantan.xlsx',
      volume: 'xlsx/2027-01-11_volume.xlsx' } },
    { start: '2027-01-18', files: {
      tezukuri: 'pdf/2027-01-18_tezukuri.pdf',
      kantan: 'pdf/2027-01-18_kantan.pdf',
      chokantan: 'pdf/2027-01-18_chokantan.pdf',
      volume: 'pdf/2027-01-18_volume.pdf',
      chokantanplus: 'pdf/2027-01-18_chokantanplus.pdf' },
      xlsx: {
      tezukuri: 'xlsx/2027-01-18_tezukuri.xlsx',
      kantan: 'xlsx/2027-01-18_kantan.xlsx',
      chokantan: 'xlsx/2027-01-18_kantan.xlsx',
      chokantanplus: 'xlsx/2027-01-18_kantan.xlsx',
      volume: 'xlsx/2027-01-18_volume.xlsx' } },
    { start: '2027-01-25', files: {
      tezukuri: 'pdf/2027-01-25_tezukuri.pdf',
      kantan: 'pdf/2027-01-25_kantan.pdf',
      chokantan: 'pdf/2027-01-25_chokantan.pdf',
      volume: 'pdf/2027-01-25_volume.pdf',
      chokantanplus: 'pdf/2027-01-25_chokantanplus.pdf' },
      xlsx: {
      tezukuri: 'xlsx/2027-01-25_tezukuri.xlsx',
      kantan: 'xlsx/2027-01-25_kantan.xlsx',
      chokantan: 'xlsx/2027-01-25_kantan.xlsx',
      chokantanplus: 'xlsx/2027-01-25_kantan.xlsx',
      volume: 'xlsx/2027-01-25_volume.xlsx' } }
  ]
};
