// 이야기 파일 목록(이 순서대로 목록과 태그가 나옴). 새 파일을 만들면 여기에 넣고
// `node tools/build-index.mjs` 로 색인(stories/index.js)을 다시 만든다. 형식은 stories/_format.md.
export const KO_FILES = [
  // 어린이
  'talmud.js', 'talmud2.js', 'talmud3.js', 'aesop.js', 'aesop2.js', 'aesop3.js', 'aesop4.js', 'korean.js', 'korean2.js', 'korean3.js', 'korean4.js', 'english.js', 'english2.js', 'grimm.js', 'grimm2.js', 'grimm3.js', 'andersen.js', 'andersen2.js', 'andersen3.js', 'perrault.js', 'perrault2.js', 'world.js', 'world-asia.js', 'world-afam.js', 'world-euro.js', 'world-nordic.js', 'world-sinbad.js', 'city-a.js', 'city-b.js', 'city-c.js', 'city-d.js', 'city-e.js', 'city-f.js', 'city-g.js', 'city-h.js', 'city-i.js', 'city-j.js', 'city-k.js', 'city-l.js', 'city-m.js', 'city-n.js', 'city-o.js', 'city-p.js', 'gosa.js', 'gosa2.js', 'gosa3.js', 'proverb.js', 'proverb2.js',
  'classics.js', 'classics2.js', 'serial-a.js', 'serial-b.js', 'serial-c.js', 'serial-d.js', 'serial-e.js', 'serial-f.js', 'serial-g.js', 'gojeon.js', 'gojeon2.js', 'history.js', 'history2.js', 'history3.js', 'people.js', 'people2.js', 'nature.js', 'nature2.js', 'nature3.js', 'nature4.js', 'nature5.js', 'nature6.js', 'nature7.js', 'nature8.js', 'nature9.js', 'science.js', 'science2.js',
  'whist1.js',
  'whist2.js',
  'whist3.js',
  'whist4.js',
  'myth1.js',
  'myth2.js',
  'jobs1.js',
  'heart1.js',
  'invent1.js',
  // 청소년(age: 'teen')
  'teen-modern.js', 'teen-modern2.js', 'teen-modern3.js', 'teen-knovel.js', 'teen-a.js', 'teen-b.js', 'teen-c.js', 'teen-d.js', 'teen-e.js', 'teen-f.js', 'teen-g.js', 'teen-kc2.js', 'teen-kc1.js', 'teen-human2.js', 'teen-h.js', 'teen-yusa.js',
  'teen-sg1.js', 'teen-sg2.js', 'teen-ch.js', 'teen-suho.js', 'teen-hongru.js', 'teen-sagi.js', 'teen-sillok1.js', 'teen-sillok2.js', 'teen-essay-modern.js', 'teen-poem.js', 'teen-essay.js', 'teen-speech.js', 'teen-lesmis.js', 'teen-80days.js', 'teen-nautilus.js', 'teen-pride.js', 'teen-twocities.js', 'teen-eyre.js', 'teen-quixote.js', 'teen-monte.js', 'teen-frank.js', 'teen-expect.js', 'teen-women.js', 'teen-musketeers.js', 'teen-wuthering.js', 'teen-dracula.js', 'teen-gatsby.js', 'teen-crime.js', 'teen-uncletom.js', 'teen-mobydick.js', 'teen-scarlet.js', 'teen-resurrection.js', 'teen-notredame.js', 'teen-redblack.js', 'teen-sense.js', 'teen-emma.js', 'teen-persuasion.js', 'teen-wells.js', 'teen-journey.js', 'teen-ivanhoe.js', 'teen-oliver.js', 'teen-copperfield.js', 'teen-phantom.js', 'teen-hesse.js', 'teen-talk1.js', 'teen-talk2.js', 'teen-talk3.js', 'teen-talk4.js', 'teen-talk5.js', 'teen-sci2.js', 'teen-speech2.js', 'teen-records.js', 'teen-ideas.js', 'teen-ws1.js', 'teen-ws2.js', 'teen-ws3.js', 'teen-ws4.js', 'teen-ws5.js', 'teen-ws6.js', 'teen-ws7.js', 'teen-ws8.js', 'teen-holmes2.js', 'teen-holmes3.js', 'teen-mystery2.js', 'teen-mystery3.js', 'teen-shake2.js', 'teen-shake3.js', 'teen-shake4.js', 'teen-shake5.js', 'teen-wh1.js', 'teen-wh2.js', 'teen-wh3.js', 'teen-wh4.js', 'teen-wh5.js', 'teen-gc1.js', 'teen-gc2.js', 'teen-shiji.js', 'teen-nat1.js', 'teen-nat2.js', 'teen-nat3.js', 'teen-jobs1.js', 'teen-heart1.js', 'teen-invent1.js',
];

// 영어 원고(영문 모드). 키 = 이야기 id.
export const EN_FILES = [
  // 청소년 영어 원고
  'en/teen-a.js', 'en/teen-e.js', 'en/teen-lesmis.js', 'en/teen-80days.js', 'en/teen-c.js', 'en/teen-d.js', 'en/teen-nautilus.js', 'en/teen-pride.js', 'en/teen-b.js', 'en/teen-f.js', 'en/teen-twocities.js', 'en/teen-eyre.js', 'en/teen-g.js', 'en/teen-h.js', 'en/teen-quixote.js', 'en/teen-monte.js', 'en/teen-frank.js', 'en/teen-expect.js', 'en/teen-mystery2.js', 'en/teen-shake2.js', 'en/teen-shake3.js', 'en/teen-women.js', 'en/teen-holmes2.js', 'en/teen-ws1.js', 'en/teen-ws2.js', 'en/teen-ws3.js', 'en/teen-ws4.js', 'en/teen-ws5.js', 'en/teen-human2.js', 'en/teen-sillok2.js', 'en/teen-essay.js', 'en/teen-speech.js', 'en/teen-speech2.js', 'en/teen-ch.js', 'en/teen-sillok1.js', 'en/teen-yusa.js', 'en/teen-sagi.js', 'en/teen-ws6.js', 'en/teen-ws7.js', 'en/teen-modern2a.js', 'en/teen-modern2b.js', 'en/teen-modern2c.js', 'en/teen-ws8.js', 'en/teen-sci2.js', 'en/teen-talk1.js', 'en/teen-talk2.js', 'en/teen-talk3.js', 'en/teen-talk4.js', 'en/teen-modern.js', 'en/teen-essay-modern.js', 'en/teen-sg1.js', 'en/teen-sg2.js', 'en/teen-modern3.js', 'en/teen-knovel.js', 'en/teen-poem.js', 'en/teen-suho.js', 'en/teen-hongru.js', 'en/teen-records.js', 'en/teen-ideas.js', 'en/teen-musketeers.js', 'en/teen-wuthering.js', 'en/teen-dracula.js', 'en/teen-gatsby.js', 'en/teen-crime.js', 'en/teen-uncletom.js', 'en/teen-mobydick.js', 'en/teen-scarlet.js', 'en/teen-resurrection.js', 'en/teen-notredame.js', 'en/teen-redblack.js', 'en/teen-sense.js', 'en/teen-emma.js', 'en/teen-persuasion.js', 'en/teen-wells.js', 'en/teen-journey.js', 'en/teen-ivanhoe.js', 'en/teen-oliver.js', 'en/teen-copperfield.js', 'en/teen-phantom.js', 'en/teen-hesse.js', 'en/teen-holmes3.js', 'en/teen-mystery3.js', 'en/teen-shake4.js', 'en/teen-shake5.js', 'en/teen-talk5.js',
  'en/set1.js', 'en/set2.js', 'en/set3.js', 'en/set4.js', 'en/set5.js', 'en/set6.js', 'en/set7.js',
  'en/set8.js', 'en/set9.js', 'en/set10.js', 'en/set11.js', 'en/set12.js', 'en/set13.js', 'en/set14.js', 'en/set15.js', 'en/set16.js', 'en/set17.js', 'en/set18.js', 'en/set19.js', 'en/set20.js', 'en/set21.js', 'en/set22.js', 'en/set23.js', 'en/set24.js', 'en/set34.js', 'en/set35.js', 'en/set36.js', 'en/set37.js', 'en/set38.js', 'en/set39.js', 'en/set40.js', 'en/set41.js', 'en/set42.js', 'en/set43.js', 'en/set44.js', 'en/set45.js', 'en/set46.js', 'en/set47.js', 'en/set48.js', 'en/set49.js', 'en/set50.js', 'en/set51.js', 'en/set52.js', 'en/set53.js', 'en/set54.js', 'en/set55.js', 'en/set56.js', 'en/set57.js', 'en/set58.js', 'en/set59.js', 'en/set60.js', 'en/set61.js', 'en/set25.js', 'en/set26.js', 'en/set27.js', 'en/set28.js', 'en/set29.js', 'en/set30.js', 'en/set31.js', 'en/set32.js', 'en/set33.js',
  'en/set62.js',
  'en/set63.js',
  'en/set64.js',
  'en/set65.js',
  'en/set66.js',
  'en/set67.js',
  'en/set68.js',
  'en/set69.js',
  'en/set70.js',
  'en/set71.js',
  'en/set72.js',
  'en/set73.js',
  'en/teen-wh1.js',
  'en/teen-wh2.js',
  'en/teen-wh3.js',
  'en/teen-wh4.js',
  'en/teen-wh5.js',
  'en/teen-gc1.js',
  'en/teen-gc2.js',
  'en/teen-kc2.js',
  'en/teen-shiji.js',
  'en/teen-nat1.js',
  'en/teen-nat2.js',
  'en/teen-nat3.js',
  'en/set74.js',
  'en/set75.js',
  'en/set76.js',
  'en/teen-jobs1.js',
  'en/teen-heart1.js',
  'en/teen-invent1.js',
  'en/teen-kc1.js',
];
