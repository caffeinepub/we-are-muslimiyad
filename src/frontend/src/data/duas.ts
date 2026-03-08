export interface Dua {
  id: number;
  nameHindi: string;
  nameUrdu: string;
  category: string;
  arabic: string;
  transliteration: string;
  meaning: string;
}

export const DUA_CATEGORIES = [
  "रोज़मर्रा की दुआएं",
  "खाने-पीने की दुआएं",
  "सफ़र की दुआएं",
  "मस्जिद की दुआएं",
  "सुबह-शाम की दुआएं",
];

export const DUAS: Dua[] = [
  {
    id: 1,
    nameHindi: "सोने की दुआ",
    nameUrdu: "سونے کی دعا",
    category: "रोज़मर्रा की दुआएं",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    transliteration: "Bismika Allahumma amutu wa ahya",
    meaning: "ऐ अल्लाह! तेरे नाम से मरता हूँ और जीता हूँ",
  },
  {
    id: 2,
    nameHindi: "उठने की दुआ",
    nameUrdu: "اٹھنے کی دعا",
    category: "रोज़मर्रा की दुआएं",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    transliteration:
      "Alhamdu lillahil-ladhi ahyana ba'da ma amatana wa-ilayhin-nushur",
    meaning:
      "तमाम तारीफ़ें उस अल्लाह के लिए हैं जिसने हमें मौत के बाद ज़िंदगी दी और उसी की तरफ़ लौटना है",
  },
  {
    id: 3,
    nameHindi: "वॉशरूम जाने की दुआ",
    nameUrdu: "واش روم جانے کی دعا",
    category: "रोज़मर्रा की दुआएं",
    arabic: "بِسْمِ اللهِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
    transliteration:
      "Bismillah, Allahumma inni a'udhu bika minal-khubuthi wal-khaba'ith",
    meaning: "अल्लाह के नाम से, ऐ अल्लाह! मैं नर और मादा शैतानों से तेरी पनाह माँगता हूँ",
  },
  {
    id: 4,
    nameHindi: "वॉशरूम से निकलने की दुआ",
    nameUrdu: "واش روم سے نکلنے کی دعا",
    category: "रोज़मर्रा की दुआएं",
    arabic: "غُفْرَانَكَ",
    transliteration: "Ghufranaka",
    meaning: "ऐ अल्लाह! मैं तेरी माफ़ी माँगता हूँ",
  },
  {
    id: 5,
    nameHindi: "आईने में देखने की दुआ",
    nameUrdu: "آئینے میں دیکھنے کی دعا",
    category: "रोज़मर्रा की दुआएं",
    arabic: "اللَّهُمَّ أَنْتَ حَسَّنْتَ خَلْقِي فَحَسِّنْ خُلُقِي",
    transliteration: "Allahumma anta hassanta khalqi fa-hassin khuluqi",
    meaning: "ऐ अल्लाह! जैसे तूने मेरी सूरत अच्छी बनाई, वैसे ही मेरा अख़लाक़ भी अच्छा बना दे",
  },
  {
    id: 6,
    nameHindi: "घर में दाख़िल होने की दुआ",
    nameUrdu: "گھر میں داخل ہونے کی دعا",
    category: "रोज़मर्रा की दुआएं",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلَجِ وَخَيْرَ الْمَخْرَجِ بِسْمِ اللهِ وَلَجْنَا وَبِسْمِ اللهِ خَرَجْنَا",
    transliteration:
      "Allahumma inni as'aluka khayral-mawlaji wa khayral-makhraji. Bismillahi walajjna wa bismillahi kharajna",
    meaning:
      "ऐ अल्लाह! मैं तुझसे दाख़िल होने और निकलने की भलाई माँगता हूँ। अल्लाह के नाम से दाख़िल हुए और निकले",
  },
  {
    id: 7,
    nameHindi: "घर से निकलने की दुआ",
    nameUrdu: "گھر سے نکلنے کی دعا",
    category: "रोज़मर्रा की दुआएं",
    arabic: "بِسْمِ اللهِ، تَوَكَّلْتُ عَلَى اللهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ",
    transliteration:
      "Bismillahi, tawakkaltu 'alallahi, wa la hawla wa la quwwata illa billah",
    meaning:
      "अल्लाह के नाम से, मैंने अल्लाह पर भरोसा किया, और कोई ताक़त और क़ुव्वत अल्लाह के सिवा नहीं",
  },
  {
    id: 8,
    nameHindi: "खाने से पहले की दुआ",
    nameUrdu: "کھانے سے پہلے کی دعا",
    category: "खाने-पीने की दुआएं",
    arabic: "بِسْمِ اللهِ وَعَلَى بَرَكَةِ اللهِ",
    transliteration: "Bismillahi wa 'ala barakatillah",
    meaning: "अल्लाह के नाम से और अल्लाह की बरकत के साथ शुरू करता हूँ",
  },
  {
    id: 9,
    nameHindi: "खाने के बाद की दुआ",
    nameUrdu: "کھانے کے بعد کی دعا",
    category: "खाने-पीने की दुआएं",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
    transliteration:
      "Alhamdu lillahil-ladhi at'amana wa saqana wa ja'alana muslimin",
    meaning: "तमाम तारीफ़ें अल्लाह के लिए जिसने हमें खिलाया, पिलाया और मुसलमान बनाया",
  },
  {
    id: 10,
    nameHindi: "पानी पीने की दुआ",
    nameUrdu: "پانی پینے کی دعا",
    category: "खाने-पीने की दुआएं",
    arabic: "بِسْمِ اللهِ",
    transliteration: "Bismillah",
    meaning: "अल्लाह के नाम से",
  },
  {
    id: 11,
    nameHindi: "सफ़र की दुआ",
    nameUrdu: "سفر کی دعا",
    category: "सफ़र की दुआएं",
    arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ",
    transliteration:
      "Subhanal-ladhi sakhkhara lana hadha wa ma kunna lahu muqrinin. Wa inna ila Rabbina lamunqalibun",
    meaning:
      "पाक है वो ज़ात जिसने इसे हमारे लिए मुसख़्ख़र किया, हम इसे क़ाबू में करने के क़ाबिल नहीं थे और हम अपने रब की तरफ़ ज़रूर लौटने वाले हैं",
  },
  {
    id: 12,
    nameHindi: "बारिश की दुआ",
    nameUrdu: "بارش کی دعا",
    category: "सफ़र की दुआएं",
    arabic: "اللَّهُمَّ صَيِّبًا نَافِعًا",
    transliteration: "Allahumma sayyiban nafi'an",
    meaning: "ऐ अल्लाह! फ़ायदेमंद बारिश नाज़िल फ़रमा",
  },
  {
    id: 13,
    nameHindi: "मस्जिद में दाख़िल होने की दुआ",
    nameUrdu: "مسجد میں داخل ہونے کی دعا",
    category: "मस्जिद की दुआएं",
    arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    transliteration: "Allahumma iftah li abwaba rahmatika",
    meaning: "ऐ अल्लाह! मेरे लिए अपनी रहमत के दरवाज़े खोल दे",
  },
  {
    id: 14,
    nameHindi: "मस्जिद से निकलने की दुआ",
    nameUrdu: "مسجد سے نکلنے کی دعا",
    category: "मस्जिद की दुआएं",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
    transliteration: "Allahumma inni as'aluka min fadhlika",
    meaning: "ऐ अल्लाह! मैं तुझसे तेरा फ़ज़्ल माँगता हूँ",
  },
  {
    id: 15,
    nameHindi: "सुबह की दुआ",
    nameUrdu: "صبح کی دعا",
    category: "सुबह-शाम की दुआएं",
    arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ",
    transliteration: "Asbahna wa asbahal-mulku lillahi walhamdu lillah",
    meaning:
      "हमने सुबह की और सारी बादशाहत अल्लाह के लिए है और तमाम तारीफ़ें अल्लाह के लिए हैं",
  },
  {
    id: 16,
    nameHindi: "शाम की दुआ",
    nameUrdu: "شام کی دعا",
    category: "सुबह-शाम की दुआएं",
    arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ",
    transliteration: "Amsayna wa amsal-mulku lillahi walhamdu lillah",
    meaning:
      "हमने शाम की और सारी बादशाहत अल्लाह के लिए है और तमाम तारीफ़ें अल्लाह के लिए हैं",
  },
];
