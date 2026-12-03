/* Dữ liệu trích từ sách "Tự học chữ Khmer" (Ngô Chân Lý, NXB Thông Tấn, 2012).
   Chữ Khmer được nhập lại từ bản quét và cần người biết tiếng Khmer rà soát. */
window.KHMER_DATA = window.KHMER_DATA || {};
window.KHMER_DATA.chapter2 = {
 "chapter": 2,
 "title": "Cách gởi chân (các chân chữ)",
 "pages": "47-70",
 "intro": {
  "pages": "47-50",
  "paragraphs": [
   "Chữ Khmer có 33 phụ âm và 32 chân; riêng chữ ឡ (lo) không có chân. Chương II học cách sử dụng các chân đó.",
   "Chữ gởi chân tức là ghép một phụ âm với một chân chữ của nó hoặc một chân chữ nào khác để hòa thành một giọng âm mới (tương tự như tr, ch, ng trong tiếng Việt).",
   "Tất cả chữ gởi chân cũng phải ráp vần với các nguyên âm để thành từ có nghĩa, giống như các bài học trong Chương I (tương tự như tre, cha, nga trong tiếng Việt).",
   "Khi đọc, ta đọc theo thứ tự: phụ âm, chân chữ, nguyên âm."
  ],
  "examples": [
   {
    "base": "ក",
    "base_read": "co = c",
    "sub": "ប",
    "sub_read": "bo",
    "km": "ក្ប",
    "read": "co-bo"
   },
   {
    "base": "គ",
    "base_read": "cô = c",
    "sub": "រ",
    "sub_read": "rô",
    "km": "គ្រ",
    "read": "cô-rô"
   },
   {
    "base": "ខ",
    "base_read": "kho = kh",
    "sub": "ច",
    "sub_read": "cho",
    "km": "ខ្ច",
    "read": "kho-cho",
    "vowel": "ី",
    "vowel_read": "ây",
    "word": "ខ្ចី",
    "word_read": "kho-chây",
    "vi": "mượn"
   },
   {
    "base": "គ",
    "base_read": "cô = c",
    "sub": "រ",
    "sub_read": "rô",
    "km": "គ្រ",
    "read": "cô-rô",
    "vowel": "ូ",
    "vowel_read": "u",
    "word": "គ្រូ",
    "word_read": "cô-ru",
    "vi": "thầy"
   }
  ],
  "rules": [
   {
    "n": 1,
    "text": "Nếu chân chữ là phụ âm giọng O thì nguyên âm cũng đọc giọng O.",
    "examples": [
     {
      "km": "ខ្ចី",
      "read": "kho-chây",
      "vi": "vay, mượn",
      "sub": "ច",
      "sub_read": "cho",
      "series": "o"
     },
     {
      "km": "ល្អី",
      "read": "lô-ây",
      "vi": "cái thúng",
      "sub": "អ",
      "sub_read": "o",
      "series": "o"
     }
    ]
   },
   {
    "n": 2,
    "text": "Nếu chân chữ là phụ âm giọng Ô thì nguyên âm cũng đọc giọng Ô.",
    "examples": [
     {
      "km": "ផ្ទះ",
      "read": "pho-tiás",
      "vi": "cái nhà",
      "sub": "ទ",
      "sub_read": "tô",
      "series": "ô"
     },
     {
      "km": "ស្ពឺ",
      "read": "so-pư",
      "vi": "(trái) khế",
      "sub": "ព",
      "sub_read": "pô",
      "series": "ô"
     }
    ]
   },
   {
    "n": 3,
    "text": "Có 9 chân chữ: ង (ngô), ញ (nhô, hai dạng chân), ន (nô), ម (mô), យ (dô), រ (rô), ល (lô), វ (vô). Khi để dưới phụ âm giọng O thì các chân này phải đổi thành giọng O.",
    "examples": [
     {
      "km": "ខ្លា",
      "read": "kho-la",
      "vi": "con cọp",
      "sub": "ល",
      "sub_read": "lô",
      "note": "không đọc là kho-lia"
     }
    ]
   },
   {
    "n": 4,
    "text": "Khi phát âm, đọc lướt qua chữ đầu và đọc rõ chữ sau, ví dụ kho-la đọc gần như kh'la. Nhưng vẫn phải có âm O hoặc âm Ô lướt qua để tránh nhầm lẫn khi viết chính tả."
   }
  ],
  "hyphen_note": "Các chữ phiên âm có gạch nối (-), ta đọc lướt qua chữ đầu và đọc rõ chữ sau. Ví dụ: ក្រួ (co-rua) đọc gần giống như c'rua; គ្រួ (cô-rua) đọc gần giống như c'rua."
 },
 "lessons": [
  {
   "id": 26,
   "page": 53,
   "type": "cluster",
   "clusters": [
    {
     "km": "ក្ដ",
     "name": "Co-đo"
    },
    {
     "km": "ក្ប",
     "name": "Co-bo"
    },
    {
     "km": "ក្រ",
     "name": "Co-ro"
    },
    {
     "km": "ក្ល",
     "name": "Co-lo"
    },
    {
     "km": "ក្អ",
     "name": "Co-o"
    }
   ],
   "vowels": [
    {
     "sign": "ា",
     "reading": "a"
    },
    {
     "sign": "ី",
     "reading": "ây"
    },
    {
     "sign": "ែ",
     "reading": "e"
    },
    {
     "sign": "ៅ",
     "reading": "au"
    },
    {
     "sign": "ើ",
     "reading": "ờ"
    },
    {
     "sign": "ះ",
     "reading": "ắs"
    }
   ],
   "tip": "Các chân chữ ្រ (rô), ្ល (lô) khi đặt dưới phụ âm giọng O phải đổi thành giọng O.",
   "vocab": [
    {
     "km": "ក្ដារ",
     "read": "co-đa",
     "vi": "ván"
    },
    {
     "km": "ក្ដៅ",
     "read": "co-đau",
     "vi": "nóng"
    },
    {
     "km": "ក្បែរ",
     "read": "co-be",
     "vi": "bên cạnh"
    },
    {
     "km": "ក្រ",
     "read": "co-ro",
     "vi": "nghèo"
    },
    {
     "km": "ក្របី",
     "read": "co-ro bây",
     "vi": "con trâu"
    },
    {
     "km": "ក្រពើ",
     "read": "co-ro pơ",
     "vi": "cá sấu"
    },
    {
     "km": "ក្រពះ",
     "read": "co-ro piás",
     "vi": "bao tử"
    },
    {
     "km": "ក្រៅ",
     "read": "co-rau",
     "vi": "ngoài"
    },
    {
     "km": "ក្លើ",
     "read": "co-lờ",
     "vi": "bạn (thân mật)"
    },
    {
     "km": "ក្អែ",
     "read": "co-e",
     "vi": "ọc (sữa)"
    }
   ],
   "reading": "ក្ដារ ក្ដៅ ក្បែរ ក្រ ក្របី ក្រពើ ក្រពះ ក្រៅ ក្លើ ក្អែ ។ តាជាថា កុំទៅក្បែរក្រពើធំពីរនោះ ។ ក្របីចៅនីឈរក្បែរគោញីនោះ ។ ក្លើពូសំពិសាសំឡទាក្ដៅ ។ តាណាំឈឺក្រពះ ។ ចៅរ៉ាក្អែ ។"
  },
  {
   "id": 27,
   "page": 54,
   "type": "cluster",
   "clusters": [
    {
     "km": "ខ្ច",
     "name": "Kho-cho"
    },
    {
     "km": "ខ្ញ",
     "name": "Kho-nho"
    },
    {
     "km": "ខ្ម",
     "name": "Kho-mo"
    },
    {
     "km": "ខ្ល",
     "name": "Kho-lo"
    },
    {
     "km": "ខ្វ",
     "name": "Kho-vo"
    },
    {
     "km": "ខ្ស",
     "name": "Kho-so"
    }
   ],
   "vowels": [
    {
     "sign": "ី",
     "reading": "ây"
    },
    {
     "sign": "ុំ",
     "reading": "um"
    },
    {
     "sign": "ែ",
     "reading": "e"
    },
    {
     "sign": "ៅ",
     "reading": "au"
    },
    {
     "sign": "ា",
     "reading": "a"
    },
    {
     "sign": "ះ",
     "reading": "ắs"
    }
   ],
   "tip": "Các chân chữ ្ញ (nhô), ្ម (mô), ្ល (lô), ្វ (vô) khi đặt dưới phụ âm giọng O phải đổi thành giọng O.",
   "vocab": [
    {
     "km": "ខ្ចី",
     "read": "kho-chây",
     "vi": "vay, non"
    },
    {
     "km": "ខ្ញី",
     "read": "kho-nhây",
     "vi": "gừng"
    },
    {
     "km": "ខ្ញុំ",
     "read": "kho-nhum",
     "vi": "tôi; tôi tớ"
    },
    {
     "km": "ខ្មៅ",
     "read": "kho-mau",
     "vi": "đen"
    },
    {
     "km": "ខ្មែរ",
     "read": "kho-me",
     "vi": "Khmer"
    },
    {
     "km": "ខ្មៅដៃ",
     "read": "kho-mau đay",
     "vi": "viết chì"
    },
    {
     "km": "ខ្លា",
     "read": "kho-la",
     "vi": "con cọp"
    },
    {
     "km": "ខ្លី",
     "read": "kho-lây",
     "vi": "ngắn"
    },
    {
     "km": "ខ្វះ",
     "read": "kho-vắs",
     "vi": "thiếu ≠ đủ"
    },
    {
     "km": "ខ្សែ",
     "read": "kho-se",
     "vi": "dây"
    }
   ],
   "reading": "ខ្ចី ខ្ញី ខ្ញុំ ខ្មៅ ខ្មែរ ខ្មៅដៃ ខ្លា ខ្លី ខ្វះ ខ្សែ ។ ខ្លាញីនោះធំ ។ សំឡទានេះខ្វះជីរ ។ ពូសំពិសាទាឆាខ្ញី ។ ខ្ញុំខ្ចីខ្មៅដៃចៅជា ។ ប៉ាខ្ញុំខ្ចីក្របីពូសំ ។ ម៉ែខ្ញុំដេរខោខ្លី ។ ខ្សែនេះខ្មៅ ។ ភាសាខ្មែរ ។"
  },
  {
   "id": 28,
   "page": 55,
   "type": "cluster",
   "clusters": [
    {
     "km": "គ្ន",
     "name": "Cô-nô"
    },
    {
     "km": "គ្រ",
     "name": "Cô-rô"
    },
    {
     "km": "ឃ្ម",
     "name": "Khô-mô"
    },
    {
     "km": "ឃ្ល",
     "name": "Khô-lô"
    }
   ],
   "vowels": [
    {
     "sign": "ា",
     "reading": "ia"
    },
    {
     "sign": "ី",
     "reading": "i"
    },
    {
     "sign": "ូ",
     "reading": "u"
    },
    {
     "sign": "ួ",
     "reading": "ua"
    },
    {
     "sign": "ែ",
     "reading": "ê"
    },
    {
     "sign": "ុំ",
     "reading": "um"
    }
   ],
   "notes": [
    "Chữ គ្នា viết là cô-nia nhưng người ta có thói quen đọc là khô-nia. Chữ គ្នីគ្នា viết là cô-ni cô-nia nhưng người ta có thói quen đọc là khô-ni khô-nia."
   ],
   "vocab": [
    {
     "km": "គ្នា",
     "read": "khô-nia",
     "vi": "(rủ) nhau"
    },
    {
     "km": "គ្នីគ្នា",
     "read": "khô-ni khô-nia",
     "vi": "bè bạn"
    },
    {
     "km": "គ្រា",
     "read": "cô-ria",
     "vi": "lúc (này)"
    },
    {
     "km": "គ្រូ",
     "read": "cô-ru",
     "vi": "thầy"
    },
    {
     "km": "គ្រែ",
     "read": "cô-rê",
     "vi": "cái giường"
    },
    {
     "km": "គ្រួសារ",
     "read": "cô-rua sa",
     "vi": "gia đình"
    },
    {
     "km": "ឃ្មុំ",
     "read": "khô-mum",
     "vi": "con ong"
    },
    {
     "km": "ខ្លាឃ្មុំ",
     "read": "kho-la khô-mum",
     "vi": "con gấu"
    },
    {
     "km": "ឃ្លា",
     "read": "khô-lia",
     "vi": "câu (văn)"
    },
    {
     "km": "លា",
     "read": "lia",
     "vi": "từ giã; con lừa"
    }
   ],
   "reading": "គ្នា គ្នីគ្នា គ្រា គ្រូ គ្រែ គ្រួសារ ឃ្មុំ ខ្លាឃ្មុំ ឃ្លា ។ គ្រែឈើនេះធំ ។ គ្រានេះ គេនាំគ្នាទៅណា ? គ្រូខ្ញុំសរសេរតែបីឃ្លា ។ ខ្លាឃ្មុំស៊ីតែឃ្មុំ ។ ចៅនីលាគ្រួសារ ទៅចំការខ្ញី ។ ចៅង៉ានាំគ្នីគ្នាទៅសាលា ។"
  },
  {
   "id": 29,
   "page": 56,
   "type": "cluster",
   "clusters": [
    {
     "km": "ច្ប",
     "name": "Cho-bo"
    },
    {
     "km": "ច្រ",
     "name": "Cho-ro"
    },
    {
     "km": "ឆ្ក",
     "name": "Chho-co"
    },
    {
     "km": "ឆ្ន",
     "name": "Chho-no"
    },
    {
     "km": "ឆ្ម",
     "name": "Chho-mo"
    },
    {
     "km": "ឆ្អ",
     "name": "Chho-o"
    }
   ],
   "vowels": [
    {
     "sign": "ា",
     "reading": "a"
    },
    {
     "sign": "ំ",
     "reading": "om"
    },
    {
     "sign": "ុះ",
     "reading": "ốs"
    },
    {
     "sign": "េះ",
     "reading": "és"
    },
    {
     "sign": "ែ",
     "reading": "e"
    },
    {
     "sign": "ាំ",
     "reading": "ăm"
    },
    {
     "sign": "ើ",
     "reading": "ờ"
    }
   ],
   "tip": "Các chân chữ ្រ (rô), ្ន (nô), ្ម (mô) khi đặt dưới phụ âm giọng O phải đổi thành giọng O.",
   "vocab": [
    {
     "km": "ច្បារ",
     "read": "cho-ba",
     "vi": "vườn"
    },
    {
     "km": "ច្រវា",
     "read": "cho-ro va",
     "vi": "cái dầm"
    },
    {
     "km": "ច្រឡំ",
     "read": "cho-ro lom",
     "vi": "lầm"
    },
    {
     "km": "ច្រមុះ",
     "read": "cho-ro mốs",
     "vi": "mũi"
    },
    {
     "km": "ច្រេះ",
     "read": "cho-rés",
     "vi": "sét (gỉ)"
    },
    {
     "km": "ឆ្កែ",
     "read": "chho-ke",
     "vi": "con chó"
    },
    {
     "km": "ឆ្នាំ",
     "read": "chho-năm",
     "vi": "năm, niên"
    },
    {
     "km": "ឆ្នាំមមែ",
     "read": "chho-năm mô mê",
     "vi": "năm Mùi"
    },
    {
     "km": "ឆ្មា",
     "read": "chho-ma",
     "vi": "con mèo"
    },
    {
     "km": "ឆ្អើរ",
     "read": "chho-ờ",
     "vi": "sấy (hun khói)"
    }
   ],
   "reading": "ច្បារ ច្រវា ច្រឡំ ច្រមុះ ច្រេះ ឆ្កែ ឆ្នាំ ឆ្មា ឆ្អើរ ។ ច្រមុះពូសំធំ ។ ឆ្កែខ្ញុំខាំឆ្មាចៅឆាំ ។ ចៅម៉ៅលីច្រវាទៅណា ? ម៉ែចៅង៉ាទៅឆ្អើរខ្ញី ។ ឆ្នាំនេះគឺឆ្នាំមមែ ។ តាសំថា កុំលីច្រឡំច្រវាគេ ។"
  },
  {
   "id": 30,
   "page": 57,
   "type": "cluster",
   "clusters": [
    {
     "km": "ជ្រ",
     "name": "Chô-rô"
    },
    {
     "km": "ឈ្ន",
     "name": "Chhô-nô"
    },
    {
     "km": "ឈ្ម",
     "name": "Chhô-mô"
    },
    {
     "km": "ឈ្ល",
     "name": "Chhô-lô"
    }
   ],
   "vowels": [
    {
     "sign": "ុះ",
     "reading": "ús"
    },
    {
     "sign": "ៅ",
     "reading": "âu"
    },
    {
     "sign": "ោះ",
     "reading": "uás"
    },
    {
     "sign": "ះ",
     "reading": "iás"
    },
    {
     "sign": "ា",
     "reading": "ia"
    }
   ],
   "vocab": [
    {
     "km": "ជ្រុះ",
     "read": "chô-rús",
     "vi": "rớt, rơi, rụng"
    },
    {
     "km": "ជ្រៅ",
     "read": "chô-râu",
     "vi": "sâu"
    },
    {
     "km": "ជ្រោះ",
     "read": "chô-ruás",
     "vi": "suối"
    },
    {
     "km": "ជ្រៅជ្រះ",
     "read": "chô-râu chô-riás",
     "vi": "sâu xa"
    },
    {
     "km": "ឈ្នះ",
     "read": "chhô-niás",
     "vi": "thắng, ăn (thua)"
    },
    {
     "km": "ឈ្មោះ",
     "read": "chhô-muás",
     "vi": "tên"
    },
    {
     "km": "ឈ្លោះគ្នា",
     "read": "chhô-luás khô-nia",
     "vi": "cãi nhau"
    }
   ],
   "reading": "ជ្រុះ ជ្រៅ ជ្រោះ ជ្រៅជ្រះ ឈ្នះ ឈ្មោះ ឈ្លោះគ្នា ។ ចៅឈ្មោះអី ? - ចៅឈ្មោះបូណា ។ កុំទៅក្បែរជ្រោះជ្រៅនោះ ។ ពូចៅង៉ាឈ្មោះរី ។ កុំឈ្លោះគ្នា ។ ប៉ាខ្ញុំចេះភាសាខ្មែរជ្រៅជ្រះ ។ ពូនីថាសេះសនោះឈ្នះ ។ ខ្មៅដៃខ្ញុំជ្រុះក្បែរជ្រោះនេះ ។"
  },
  {
   "id": 31,
   "page": 58,
   "type": "cluster",
   "clusters": [
    {
     "km": "ត្ប",
     "name": "To-bo"
    },
    {
     "km": "ត្រ",
     "name": "To-ro"
    }
   ],
   "vowels": [
    {
     "sign": "ា",
     "reading": "a"
    },
    {
     "sign": "ោះ",
     "reading": "ós"
    },
    {
     "sign": "ែ",
     "reading": "e"
    },
    {
     "sign": "ី",
     "reading": "ây"
    },
    {
     "sign": "ាំ",
     "reading": "ăm"
    },
    {
     "sign": "ើ",
     "reading": "ờ"
    },
    {
     "sign": "ួ",
     "reading": "ua"
    }
   ],
   "tip": "Chân chữ ្រ (rô) khi đặt dưới phụ âm giọng O phải đổi thành giọng O.",
   "vocab": [
    {
     "km": "ត្បារ",
     "read": "to-ba",
     "vi": "ngoáy (tai)"
    },
    {
     "km": "ត្រា",
     "read": "to-ra",
     "vi": "con dấu"
    },
    {
     "km": "បោះត្រា",
     "read": "bós to-ra",
     "vi": "đóng dấu"
    },
    {
     "km": "ត្រែ",
     "read": "to-re",
     "vi": "kèn"
    },
    {
     "km": "ត្រី",
     "read": "to-rây",
     "vi": "con cá"
    },
    {
     "km": "ត្រាំ",
     "read": "to-răm",
     "vi": "ngâm (nước)"
    },
    {
     "km": "ត្រីឆ្អើរ",
     "read": "to-rây chho-ờ",
     "vi": "cá sấy"
    },
    {
     "km": "យួរ",
     "read": "dua",
     "vi": "xách"
    }
   ],
   "reading": "ត្បារ ត្រា បោះត្រា ត្រែ ត្រី ត្រាំ ត្រីឆ្អើរ ។ ចៅសំត្បារច្រមុះប៉ាវា ។ ពូជាយួរត្រីឆ្អើរទៅណា ? ត្រែនោះធំ ។ ប៉ាចៅង៉ាទៅបោះត្រានៅសាលា ។ តានីពិសាបបរត្រីក្ដៅ ។ តាជាថាកុំត្រាំត្រីឆ្អើរយូរ ។"
  },
  {
   "id": 32,
   "page": 59,
   "type": "cluster",
   "clusters": [
    {
     "km": "ថ្ង",
     "name": "Tho-ngo"
    },
    {
     "km": "ថ្ន",
     "name": "Tho-no"
    },
    {
     "km": "ថ្ម",
     "name": "Tho-mo"
    },
    {
     "km": "ថ្ល",
     "name": "Tho-lo"
    }
   ],
   "vowels": [
    {
     "sign": "ៃ",
     "reading": "ay"
    },
    {
     "sign": "ាំ",
     "reading": "ăm"
    },
    {
     "sign": "ី",
     "reading": "ây"
    },
    {
     "sign": "ា",
     "reading": "a"
    },
    {
     "sign": "ុះ",
     "reading": "ốs"
    },
    {
     "sign": "ៅ",
     "reading": "au"
    }
   ],
   "tip": "Các chân chữ ្ង (ngô), ្ន (nô), ្ម (mô), ្ល (lô) khi đặt dưới phụ âm giọng O phải đổi thành giọng O.",
   "vocab": [
    {
     "km": "ថ្ងៃ",
     "read": "tho-ngay",
     "vi": "ngày"
    },
    {
     "km": "ថ្ងៃក្ដៅ",
     "read": "tho-ngay co-đau",
     "vi": "trời nắng"
    },
    {
     "km": "ថ្នាំ",
     "read": "tho-năm",
     "vi": "thuốc"
    },
    {
     "km": "ថ្ម",
     "read": "tho-mo",
     "vi": "(cục) đá"
    },
    {
     "km": "ថ្មី",
     "read": "tho-mây",
     "vi": "mới"
    },
    {
     "km": "ថ្លា",
     "read": "tho-la",
     "vi": "trong ≠ đục"
    },
    {
     "km": "ថ្លៃ",
     "read": "tho-lay",
     "vi": "mắc, đắt; giá"
    },
    {
     "km": "ចុះថ្លៃ",
     "read": "chốs tho-lay",
     "vi": "hạ giá"
    },
    {
     "km": "តថ្លៃ",
     "read": "to tho-lay",
     "vi": "mà cả, trả giá"
    }
   ],
   "reading": "ថ្ងៃ ថ្ងៃក្ដៅ ថ្នាំ ថ្ម ថ្មី ថ្លា ថ្លៃ ចុះថ្លៃ ។ ថ្ងៃនេះ ពូសំលីថ្មធំនោះទៅណា ? តាជាពិសាថ្នាំឈឺក្រពះនេះ ។ ខោខ្លីនេះនៅថ្មី ។ គេថាឆ្នាំនេះ ត្រីឆ្អើរចុះថ្លៃ ។ ខោនេះថ្លៃ ។ គេចុះថ្លៃទេ ?"
  },
  {
   "id": 33,
   "page": 60,
   "type": "cluster",
   "clusters": [
    {
     "km": "ទ្រ",
     "name": "Tô-rô"
    },
    {
     "km": "ទ្វ",
     "name": "Tô-vô"
    },
    {
     "km": "ធ្ន",
     "name": "Thô-nô"
    },
    {
     "km": "ធ្ល",
     "name": "Thô-lô"
    },
    {
     "km": "ធ្វ",
     "name": "Thô-vô"
    }
   ],
   "vowels": [
    {
     "sign": "ូ",
     "reading": "u"
    },
    {
     "sign": "ា",
     "reading": "ia"
    },
    {
     "sign": "ើ",
     "reading": "ơ"
    },
    {
     "sign": "ី",
     "reading": "i"
    }
   ],
   "notes": [
    "Chữ ទ្វារ viết là tô-via nhưng người ta có thói quen đọc là thô-via."
   ],
   "vocab": [
    {
     "km": "ទ្រ",
     "read": "tô-rô",
     "vi": "chống, đỡ"
    },
    {
     "km": "ទ្រូ",
     "read": "tô-ru",
     "vi": "cái lờ bắt cá"
    },
    {
     "km": "ទ្រអ៊ូ",
     "read": "tô-rô u",
     "vi": "cái đờn cò"
    },
    {
     "km": "ទ្វារ",
     "read": "thô-via",
     "vi": "cửa"
    },
    {
     "km": "ធ្នូ",
     "read": "thô-nu",
     "vi": "cái cung"
    },
    {
     "km": "ខែធ្នូ",
     "read": "khe thô-nu",
     "vi": "tháng 12"
    },
    {
     "km": "ទីធ្លា",
     "read": "ti thô-lia",
     "vi": "sân"
    },
    {
     "km": "ធ្វើ",
     "read": "thô-vơ",
     "vi": "làm"
    },
    {
     "km": "ធ្វើការ",
     "read": "thô-vơ ca",
     "vi": "làm việc"
    }
   ],
   "reading": "ទ្រ ទ្រូ ទ្រអ៊ូ ទ្វារ ធ្នូ ខែធ្នូ ទីធ្លា ធ្វើ ធ្វើការ ។ ទីធ្លាសាលានេះធំ ។ ទ្រូនេះនៅថ្មី ។ ខែធ្នូនេះ ខ្ញុំទៅធ្វើការនៅសាលានោះ ។ ចៅម៉ៅខ្ចីធ្នូឈើពូសំ ។ ពូសំធ្វើទ្វារឈើធំពីរ ។ ប៉ាចៅង៉ាទៅសាលានោះធ្វើអី ? - ប៉ាវាទៅបោះត្រា ។"
  },
  {
   "id": 34,
   "page": 61,
   "type": "cluster",
   "clusters": [
    {
     "km": "ប្ដ",
     "name": "Po-đo"
    },
    {
     "km": "ប្រ",
     "name": "Po-ro"
    }
   ],
   "vowels": [
    {
     "sign": "ី",
     "reading": "ây"
    },
    {
     "sign": "ើ",
     "reading": "ờ"
    },
    {
     "sign": "ែ",
     "reading": "e"
    },
    {
     "sign": "ៃ",
     "reading": "ay"
    },
    {
     "sign": "េះ",
     "reading": "és"
    },
    {
     "sign": "ាំ",
     "reading": "ăm"
    }
   ],
   "tip": "Chữ ប (bo) khi có một chân chữ đi theo thì đổi âm bo thành po. Ví dụ: ប (bo) có chân ្ដ (đo) đọc thành ប្ដ (po-đo).",
   "vocab": [
    {
     "km": "ប្ដី",
     "read": "po-đây",
     "vi": "chồng"
    },
    {
     "km": "ប្រើ",
     "read": "po-rờ",
     "vi": "sử dụng"
    },
    {
     "km": "ប្រជុំ",
     "read": "po-ro chum",
     "vi": "họp"
    },
    {
     "km": "ប្រែ",
     "read": "po-re",
     "vi": "trở, lật"
    },
    {
     "km": "ប្រៃ",
     "read": "po-ray",
     "vi": "mặn"
    },
    {
     "km": "ប្រាំ",
     "read": "po-răm",
     "vi": "5"
    },
    {
     "km": "ប្រាំបី",
     "read": "po-răm bây",
     "vi": "8"
    },
    {
     "km": "ប្រាំពីរ",
     "read": "po-răm pi",
     "vi": "7"
    },
    {
     "km": "ប្រេះ",
     "read": "po-rés",
     "vi": "nứt"
    },
    {
     "km": "ចែ",
     "read": "che",
     "vi": "chị"
    }
   ],
   "reading": "ប្ដី ប្រើ ប្រជុំ ប្រែ ប្រៃ ប្រាំ ប្រេះ ប្រាំបី ប្រាំពីរ ។ សំឡទានេះប្រៃ ។ ទូឈើថ្មីនេះប្រេះ ។ កុំប្រើកៅអីឈើនោះ ។ ប្ដីចែសំដាំខ្ញីប្រាំបីចំការ ។ គេនាំគ្នាទៅប្រជុំនៅទីធ្លាសាលា ។ កុំប្រែត្រីឆ្អើរនោះ ។"
  },
  {
   "id": 35,
   "page": 62,
   "type": "cluster",
   "clusters": [
    {
     "km": "ផ្ក",
     "name": "Pho-co"
    },
    {
     "km": "ផ្គ",
     "name": "Pho-cô"
    },
    {
     "km": "ផ្ង",
     "name": "Pho-ngo"
    },
    {
     "km": "ផ្ញ",
     "name": "Pho-nho"
    },
    {
     "km": "ផ្ទ",
     "name": "Pho-tô"
    },
    {
     "km": "ផ្ល",
     "name": "Pho-lo"
    },
    {
     "km": "ផ្ស",
     "name": "Pho-so"
    }
   ],
   "vowels": [
    {
     "sign": "ា",
     "reading": "a"
    },
    {
     "sign": "ើ",
     "reading": "ờ"
    },
    {
     "sign": "ី",
     "reading": "ây"
    },
    {
     "sign": "ះ",
     "reading": "ắs"
    },
    {
     "sign": "ែ",
     "reading": "e"
    }
   ],
   "tip": "Các chân chữ ្ង (ngô), ្ញ (nhô), ្ល (lô) khi đặt dưới phụ âm giọng O phải đổi thành giọng O.",
   "vocab": [
    {
     "km": "ផ្កា",
     "read": "pho-ca",
     "vi": "hoa"
    },
    {
     "km": "ផ្គរ",
     "read": "pho-cô",
     "vi": "sấm"
    },
    {
     "km": "ផ្ងារ",
     "read": "pho-nga",
     "vi": "ngửa"
    },
    {
     "km": "ផ្ញើ",
     "read": "pho-nhờ",
     "vi": "gởi"
    },
    {
     "km": "ផ្ទី",
     "read": "pho-ti",
     "vi": "rau dền"
    },
    {
     "km": "ផ្ទះ",
     "read": "pho-tiás",
     "vi": "nhà"
    },
    {
     "km": "ផ្លែ",
     "read": "pho-le",
     "vi": "quả, trái"
    },
    {
     "km": "ផ្លែឈើ",
     "read": "pho-le chhơ",
     "vi": "trái cây"
    },
    {
     "km": "ផ្សា",
     "read": "pho-sa",
     "vi": "rát"
    },
    {
     "km": "ផ្សារ",
     "read": "pho-sa",
     "vi": "chợ"
    }
   ],
   "reading": "ផ្កា ផ្គរ ផ្ងារ ផ្ញើ ផ្ទី ផ្ទះ ផ្លែ ផ្លែឈើ ផ្សា ផ្សារ ។ ចៅជាបេះផ្កាផ្ញើទៅម៉ែវា ។ ផ្ទះខ្ញុំនៅក្បែរផ្សារធំថ្មី ។ ដំបៅនេះផ្សា ។ សំឡផ្ទីនេះប្រៃ ។ ចៅមីបេះផ្លែឈើទុំញ៉ាំ ។ តាសំថាកុំបេះផ្កាគេដាំ ។"
  },
  {
   "id": 36,
   "page": 63,
   "type": "cluster",
   "clusters": [
    {
     "km": "ព្ន",
     "name": "Pô-nô"
    },
    {
     "km": "ព្យ",
     "name": "Pô-dô"
    },
    {
     "km": "ព្រ",
     "name": "Pô-rô"
    },
    {
     "km": "ភ្ជ",
     "name": "Phô-chô"
    },
    {
     "km": "ភ្ន",
     "name": "Phô-nô"
    },
    {
     "km": "ភ្ល",
     "name": "Phô-lô"
    }
   ],
   "vowels": [
    {
     "sign": "ឺ",
     "reading": "ư"
    },
    {
     "sign": "ៅ",
     "reading": "âu"
    },
    {
     "sign": "ុះ",
     "reading": "ús"
    },
    {
     "sign": "ួ",
     "reading": "ua"
    },
    {
     "sign": "ៃ",
     "reading": "ây"
    },
    {
     "sign": "ោះ",
     "reading": "uás"
    },
    {
     "sign": "ះ",
     "reading": "iás"
    },
    {
     "sign": "ំ",
     "reading": "um"
    }
   ],
   "vocab": [
    {
     "km": "ព្នៅ",
     "read": "pô-nâu",
     "vi": "(trái) quách"
    },
    {
     "km": "ព្យុះ",
     "read": "pô-dús",
     "vi": "bão"
    },
    {
     "km": "ព្យួរ",
     "read": "pô-dua",
     "vi": "treo (áo)"
    },
    {
     "km": "កំព្រា",
     "read": "com pô-ria",
     "vi": "mồ côi"
    },
    {
     "km": "ព្រៃ",
     "read": "pô-rây",
     "vi": "rừng"
    },
    {
     "km": "ពីព្រោះ",
     "read": "pi pô-ruás",
     "vi": "bởi vì"
    },
    {
     "km": "ព្រះ",
     "read": "pô-riás",
     "vi": "Phật"
    },
    {
     "km": "ភ្ជួរ",
     "read": "phô-chua",
     "vi": "cày"
    },
    {
     "km": "ភ្នំ",
     "read": "phô-num",
     "vi": "núi"
    },
    {
     "km": "ភ្លឺ",
     "read": "phô-lư",
     "vi": "sáng ≠ tối"
    }
   ],
   "reading": "ផ្លែព្នៅ ព្យុះ ព្យួរ កំព្រា ព្រៃ ពីព្រោះ ព្រះ ភ្ជួរ ភ្នំ ភ្លឺ ។ ចៅនីព្យួរខោក្បែរផ្លែព្នៅ ។ គេថាឆេះព្រៃនោះ ។ ថ្ងៃនេះ តាជាទៅភ្ជួរដី ។ ភ្នំនេះធំ ។ ចៅង៉ាកំព្រាម៉ែ ។ ចៅសំឈឺពោះ ពីព្រោះវាបេះផ្លែឈើខ្ចីញ៉ាំ ។ ពូសំថា ថ្ងៃនេះ ព្យុះធំ ។"
  },
  {
   "id": 37,
   "page": 64,
   "type": "cluster",
   "clusters": [
    {
     "km": "ម្ជ",
     "name": "Mô-chô"
    },
    {
     "km": "ម្ន",
     "name": "Mô-nô"
    },
    {
     "km": "ម្ភ",
     "name": "Mô-phô"
    },
    {
     "km": "ម្រ",
     "name": "Mô-rô"
    },
    {
     "km": "ម្ល",
     "name": "Mô-lô"
    },
    {
     "km": "ម្ស",
     "name": "Mô-so"
    }
   ],
   "vowels": [
    {
     "sign": "ូ",
     "reading": "u"
    },
    {
     "sign": "ី",
     "reading": "i"
    },
    {
     "sign": "ា",
     "reading": "ia"
    },
    {
     "sign": "ៃ",
     "reading": "ây"
    },
    {
     "sign": "ះ",
     "reading": "iás"
    },
    {
     "sign": "ិះ",
     "reading": "ís"
    },
    {
     "sign": "ៅ",
     "reading": "âu"
    }
   ],
   "notes": [
    "Chữ ធ្វើពី nghĩa là làm từ."
   ],
   "vocab": [
    {
     "km": "ម្ជូរ",
     "read": "mô-chu",
     "vi": "đồ (ăn) chua"
    },
    {
     "km": "សំឡម្ជូរ",
     "read": "som lo mô-chu",
     "vi": "canh chua"
    },
    {
     "km": "ម្នីម្នា",
     "read": "mô-ni mô-nia",
     "vi": "vội vã"
    },
    {
     "km": "ម្ភៃ",
     "read": "mô-phây",
     "vi": "20"
    },
    {
     "km": "ម្ភៃពីរ",
     "read": "mô-phây pi",
     "vi": "22"
    },
    {
     "km": "ម្រះ",
     "read": "mô-riás",
     "vi": "(trái) khổ qua"
    },
    {
     "km": "ផ្កាម្លិះ",
     "read": "pho-ca mô-lís",
     "vi": "hoa lài"
    },
    {
     "km": "ម្លូ",
     "read": "mô-lu",
     "vi": "trầu"
    },
    {
     "km": "ម្សៅ",
     "read": "mô-sau",
     "vi": "bột; phấn (thoa mặt)"
    },
    {
     "km": "ម្សៅមី",
     "read": "mô-sau mi",
     "vi": "bột mì"
    },
    {
     "km": "សាប៊ូម្សៅ",
     "read": "sa bu mô-sau",
     "vi": "xà bông bột"
    }
   ],
   "reading": "ម្ជូរ សំឡម្ជូរ ម្នីម្នា ម្ភៃ ម្ភៃពីរ ផ្លែម្រះ ផ្កាម្លិះ ម្លូ ម្សៅ សាប៊ូម្សៅ ។ កុំបេះផ្កាម្លិះគេ ។ ពូជាពិសាសំឡម្ជូរត្រីក្ដៅ ។ តានីបេះផ្លែម្រះម្ភៃផ្លែ ។ ចៅង៉ាម្នីម្នាទៅផ្សារ ។ តាសំផ្ញើនំម្ភៃពីរទៅផ្ទះ ។ សាប៊ូម្សៅនេះនៅថ្មី ។ នំនេះ គេធ្វើពីម្សៅមី ។"
  },
  {
   "id": 38,
   "page": 65,
   "type": "cluster",
   "clusters": [
    {
     "km": "ល្ង",
     "name": "Lô-ngô"
    },
    {
     "km": "ល្ប",
     "name": "Lô-bo"
    },
    {
     "km": "ល្ព",
     "name": "Lô-pô"
    },
    {
     "km": "ល្វ",
     "name": "Lô-vô"
    },
    {
     "km": "ល្អ",
     "name": "Lô-o"
    }
   ],
   "vowels": [
    {
     "sign": "ី",
     "reading": "i"
    },
    {
     "sign": "ើ",
     "reading": "ơ"
    },
    {
     "sign": "ៅ",
     "reading": "âu"
    }
   ],
   "vocab": [
    {
     "km": "ល្ង",
     "read": "lô-ngô",
     "vi": "mè, vừng"
    },
    {
     "km": "ល្ងីល្ងើ",
     "read": "lô-ngi lô-ngơ",
     "vi": "đần độn"
    },
    {
     "km": "ល្បីឈ្មោះ",
     "read": "lô-bây chhô-muás",
     "vi": "danh tiếng, nổi danh"
    },
    {
     "km": "ល្ពៅ",
     "read": "lô-pâu",
     "vi": "bí đỏ"
    },
    {
     "km": "ផ្លែល្វា",
     "read": "pho-le lô-via",
     "vi": "trái sung"
    },
    {
     "km": "ល្អ",
     "read": "lô-o",
     "vi": "tốt"
    },
    {
     "km": "ល្អី",
     "read": "lô-ây",
     "vi": "cái thúng"
    },
    {
     "km": "ទៅជា",
     "read": "tâu chia",
     "vi": "trở thành"
    },
    {
     "km": "តែ ... ទេ",
     "read": "",
     "vi": "chỉ ... mà thôi"
    }
   ],
   "reading": "ល្ង ល្ងីល្ងើ ល្បីឈ្មោះ ល្ពៅ ផ្លែល្វា ល្អ ល្អី ។ តាសំដាំល្ងខ្មៅបីចំការ ។ ចៅកែចេះធ្វើល្អី ។ ថ្នាំគ្រូជា ល្បីឈ្មោះយូរឆ្នាំ ។ ផ្លែល្វាល្អតែក្រៅទេ ។ ចៅពៅយួរផ្លែល្ពៅទៅផ្ទះ ។ ចៅសៅឈឺយូរថ្ងៃទៅជាល្ងីល្ងើ ។ ពូជាសួរថា ថ្នាំឈឺពោះនេះនៅល្អទេ ?"
  },
  {
   "id": 39,
   "page": "66-67",
   "type": "cluster",
   "clusters": [
    {
     "km": "ស្ក",
     "name": "So-co"
    },
    {
     "km": "ស្គ",
     "name": "So-cô"
    },
    {
     "km": "ស្ង",
     "name": "So-ngo"
    },
    {
     "km": "ស្ដ",
     "name": "So-đo"
    },
    {
     "km": "ស្ន",
     "name": "So-no"
    },
    {
     "km": "ស្ប",
     "name": "So-bo"
    },
    {
     "km": "ស្ព",
     "name": "So-pô"
    },
    {
     "km": "ស្ម",
     "name": "So-mo"
    },
    {
     "km": "ស្រ",
     "name": "So-ro"
    },
    {
     "km": "ស្ល",
     "name": "So-lo"
    },
    {
     "km": "ស្វ",
     "name": "So-vo"
    },
    {
     "km": "ស្អ",
     "name": "So-o"
    }
   ],
   "tip": "Các chân chữ ្ង (ngô), ្ន (nô), ្ម (mô), ្រ (rô), ្ល (lô), ្វ (vô) khi đặt dưới phụ âm giọng O phải đổi thành giọng O.",
   "notes": [
    "Cuối bài sách in lời chúc សួស្ដីឆ្នាំថ្មី ! nghĩa là Chào mừng năm mới!"
   ],
   "vocab": [
    {
     "km": "ស្ករ",
     "read": "so-co",
     "vi": "đường (ăn)"
    },
    {
     "km": "ស្គរ",
     "read": "so-cô",
     "vi": "cái trống"
    },
    {
     "km": "ស្ងោរ",
     "read": "so-ngao",
     "vi": "luộc"
    },
    {
     "km": "ស្ដាំ",
     "read": "so-đăm",
     "vi": "(bên) phải"
    },
    {
     "km": "ស្ន",
     "read": "so-no",
     "vi": "cái chĩa"
    },
    {
     "km": "ស្នាដៃ",
     "read": "so-na đay",
     "vi": "thành tích"
    },
    {
     "km": "ស្បៃ",
     "read": "so-bay",
     "vi": "vải mùng"
    },
    {
     "km": "ផ្លែស្ពឺ",
     "read": "pho-le so-pư",
     "vi": "trái khế"
    },
    {
     "km": "ស្ពៃ",
     "read": "so-pây",
     "vi": "cải"
    },
    {
     "km": "ស្មា",
     "read": "so-ma",
     "vi": "vai"
    },
    {
     "km": "ស្មៅ",
     "read": "so-mau",
     "vi": "cỏ"
    },
    {
     "km": "ស្រា",
     "read": "so-ra",
     "vi": "rượu"
    },
    {
     "km": "ស្រី",
     "read": "so-rây",
     "vi": "gái, nữ, phụ nữ"
    },
    {
     "km": "ស្រែ",
     "read": "so-re",
     "vi": "ruộng"
    },
    {
     "km": "ភ្លឺស្រែ",
     "read": "phô-lư so-re",
     "vi": "bờ ruộng"
    },
    {
     "km": "ស្លា",
     "read": "so-la",
     "vi": "(trái) cau"
    },
    {
     "km": "ស្វា",
     "read": "so-va",
     "vi": "con khỉ"
    },
    {
     "km": "ស្អី",
     "read": "so-ây",
     "vi": "cái gì"
    }
   ],
   "reading": "ស្ករ ស្គរ ស្ងោរ ដៃស្ដាំ ស្ន ស្នាដៃ ស្បៃ ផ្លែស្ពឺ ស្ពៃ ស្មា ស្មៅ ស្រា ស្រី ស្រែ ភ្លឺស្រែ ស្លា ស្វា ស្អី ។ តាសំធ្វើស្នឈើម្ភៃប្រាំ ។ ចៅជាដាំស្ពៃសប្រាំបីចំការ ។ ស្វាធំនោះស៊ីស្អី ? អ៊ំស្រីខ្ញុំពិសាស្លាម្លូ ។ ចៅង៉ាស្ងោរល្ពៅពីរផ្លែ ។ តានីឈឺស្មាស្ដាំយូរឆ្នាំ ។ ចៅមីដើរលើភ្លឺស្រែពូជា ។ ចៅង៉ាឈឺពោះពីព្រោះវាញ៉ាំផ្លែស្ពឺខ្ចី ។ ថ្ងៃនេះ ប៉ាខ្ញុំទៅភ្ជួរស្រែ ក្បែរភ្នំនោះ ។ គោចៅជា ស៊ីស្មៅលើភ្លឺស្រែតាសំ ។"
  },
  {
   "id": 40,
   "page": 68,
   "type": "sentences",
   "title": "Học ôn lại",
   "sentences": [
    {
     "km": "ម៉ែចៅង៉ាពិសាស្លាម្លូ ។",
     "vi": "Mẹ cháu Nga ăn trầu cau."
    },
    {
     "km": "វិទ្យុនេះនៅថ្មី ។",
     "vi": "Máy thu thanh này còn mới."
    },
    {
     "km": "តាសំពិសាថ្នាំឈឺក្រពះនេះ ។",
     "vi": "Ông Som uống thuốc đau bao tử này."
    },
    {
     "km": "ចៅសំចេះស្លសំឡម្ជូរស្ពឺ ។",
     "vi": "Cháu Som biết nấu canh chua khế."
    },
    {
     "km": "ផ្ទះអ៊ំស្រីខ្ញុំនៅក្បែរផ្សារធំថ្មី ។",
     "vi": "Nhà bác gái tôi ở cạnh chợ lớn mới."
    },
    {
     "km": "ពូរីម្នីម្នានាំចៅង៉ាទៅណា ?",
     "vi": "Chú Ry vội vã dẫn cháu Nga đi đâu?"
    },
    {
     "km": "ថ្ងៃនេះ ប៉ាចៅជាទៅបោះត្រានៅសាលាយូរម្ល៉េះ !",
     "vi": "Hôm nay ba cháu Chia đi đóng dấu ở trường lâu thế!"
    },
    {
     "km": "ចៅនីយួរត្រីឆ្អើរទៅផ្សារ ។",
     "vi": "Cháu Ny xách cá sấy đi chợ."
    },
    {
     "km": "ចៅឡេផ្ញើស្ករសប្រាំគីឡូទៅផ្ទះប៉ាវា ។",
     "vi": "Cháu Lê gởi năm kí lô đường (cát) trắng về nhà cha nó."
    },
    {
     "km": "ខ្ញុំឈ្មោះ សុខា, អាយុ ២២ ឆ្នាំ ធ្វើការនៅសាលានោះ ។",
     "vi": "Tôi tên Số Kha, 22 tuổi, làm việc ở trường kia."
    }
   ],
   "notes": [
    "២២ đọc là ម្ភៃពីរ."
   ]
  },
  {
   "id": 41,
   "page": 69,
   "type": "subscripts",
   "title": "Học ôn lại các chân chữ",
   "notes": [
    "Chữ Nhô có hai chân chữ: chân nhỏ dùng đặt dưới các phụ âm khác, chân đầy đủ dùng đặt dưới chính chữ Nhô (xem Chương IV)."
   ]
  },
  {
   "id": 42,
   "page": 70,
   "type": "self-subscripts",
   "title": "Ôn lại các phụ âm",
   "notes": [
    "Mỗi phụ âm được in kèm chân của chính nó. Riêng chữ ឡ (Lo) không có chân."
   ]
  }
 ]
};
