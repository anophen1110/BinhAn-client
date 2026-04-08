// numberToText.ts - TypeScript ES5

interface CurrencyExchange {
  [code: string]: string
}

const currencyExchange: CurrencyExchange = {
  AED: "dirham Các Tiểu vương quốc Ả Rập Thống nhất",
  AFN: "afghani Afghanistan",
  ALL: "lek Albania",
  AMD: "dram Armenia",
  ANG: "guilder Antille Hà Lan",
  AOA: "kwanza Angola",
  ARS: "peso Argentina",
  AUD: "đô la Úc",
  AWG: "florin Aruba",
  AZN: "manat Azerbaijan",
  BAM: "mark Bosnia và Herzegovina",
  BBD: "đô la Barbados",
  BDT: "taka Bangladesh",
  BGN: "lev Bulgaria",
  BHD: "dinar Bahrain",
  BIF: "franc Burundi",
  BMD: "đô la Bermuda",
  BND: "đô la Brunei",
  BOB: "boliviano Bolivia",
  BRL: "real Brazil",
  BSD: "đô la Bahamas",
  BTN: "ngultrum Bhutan",
  BWP: "pula Botswana",
  BYN: "rubel Belarus",
  BZD: "đô la Belize",
  CAD: "đô la Canada",
  CDF: "franc Congo DRC",
  CHF: "franc Thụy Sĩ",
  CLP: "peso Chile",
  CNY: "nhân dân tệ Trung Quốc",
  COP: "peso Colombia",
  CRC: "colon Costa Rica",
  CUP: "peso Cuba",
  CVE: "escudo Cape Verde",
  CZK: "koruna Cộng hòa Séc",
  DJF: "franc Djibouti",
  DKK: "krone Đan Mạch",
  DOP: "peso Dominican",
  DZD: "dinar Algeria",
  EGP: "bảng Ai Cập",
  ERN: "nakfa Eritrea",
  ETB: "birr Ethiopia",
  EUR: "euro",
  FJD: "đô la Fiji",
  FKP: "pound Falkland Islands",
  GBP: "bảng Anh",
  GEL: "lari Georgia",
  GGP: "pound Guernsey",
  GHS: "cedi Ghana",
  GIP: "pound Gibraltar",
  GMD: "dalasi Gambia",
  GNF: "franc Guinea",
  GTQ: "quetzal Guatemala",
  GYD: "đô la Guyana",
  HKD: "đô la Hồng Kông",
  HNL: "lempira Honduras",
  HRK: "kuna Croatia",
  HTG: "gourde Haiti",
  HUF: "forint Hungary",
  IDR: "rupiah Indonesia",
  ILS: "shekel Israel",
  IMP: "pound Isle of Man",
  INR: "rupee Ấn Độ",
  IQD: "dinar Iraq",
  IRR: "rial Iran",
  ISK: "króna Iceland",
  JMD: "đô la Jamaica",
  JOD: "dinar Jordan",
  JPY: "yên",
  KES: "shilling Kenya",
  KGS: "som Kyrgyzstan",
  KHR: "riel Campuchia",
  KMF: "franc Comoros",
  KRW: "won Hàn Quốc",
  KWD: "dinar Kuwait",
  KYD: "đô la Quần đảo Cayman",
  KZT: "tenge Kazakhstan",
  LAK: "kip Lào",
  LBP: "bảng Liban",
  LKR: "rupee Sri Lanka",
  LRD: "đô la Liberia",
  LSL: "loti Lesotho",
  LTL: "litas Lithuania",
  LVL: "lats Latvia",
  LYD: "dinar Libya",
  MAD: "dirham Morocco",
  MDL: "leu Moldova",
  MGA: "ariary Madagascar",
  MKD: "denar Bắc Macedonia",
  MMK: "kyat Myanmar",
  MNT: "tugrik Mông Cổ",
  MOP: "pataca Macao",
  MRU: "ouguiya Mauritania",
  MUR: "rupee Mauritius",
  MVR: "rufiyaa Maldives",
  MWK: "kwacha Malawi",
  MXN: "peso Mexico",
  MYR: "ringgit Malaysia",
  MZN: "metical Mozambique",
  NAD: "đô la Namibia",
  NGN: "naira Nigeria",
  NIO: "córdoba Nicaragua",
  NOK: "krone Na Uy",
  NPR: "rupee Nepal",
  NZD: "đô la New Zealand",
  OMR: "rial Oman",
  PAB: "balboa Panama",
  PEN: "nuevo sol Peru",
  PGK: "kina Papua New Guinea",
  PHP: "peso Philippines",
  PKR: "rupee Pakistan",
  PLN: "zloty Ba Lan",
  PYG: "guarani Paraguay",
  QAR: "rial Qatar",
  RON: "leu Romania",
  RSD: "dinar Serbia",
  RUB: "ruble Nga",
  RWF: "franc Rwanda",
  SAR: "riyal Ả Rập Xê Út",
  SBD: "đô la Quần đảo Solomon",
  SCR: "rupee Seychelles",
  SEK: "krona Thụy Điển",
  SGD: "đô la Singapore",
  SHP: "pound Saint Helena",
  SLL: "leone Sierra Leone",
  SOS: "shilling Somalia",
  SRD: "đô la Suriname",
  SSP: "pound Nam Sudan",
  STN: "dobra São Tomé và Príncipe",
  SYP: "bảng Syria",
  SZL: "lilangeni Swaziland",
  THB: "baht Thái Lan",
  TJS: "somoni Tajikistan",
  TMT: "manat Turkmenistan",
  TND: "dinar Tunisia",
  TOP: "paʻanga Tonga",
  TRY: "lira Thổ Nhĩ Kỳ",
  TTD: "đô la Trinidad và Tobago",
  TWD: "đô la Đài Loan",
  TZS: "shilling Tanzania",
  UAH: "hryvnia Ukraine",
  UGX: "shilling Uganda",
  UYU: "peso Uruguay",
  UZS: "sum Uzbekistan",
  VEF: "bolívar Venezuela",
  VND: "đồng",
  VUV: "vatu Vanuatu",
  WST: "tala Samoa",
  XAF: "franc CFA Tây và Trung Phi",
  XAG: "bạc (XAG)",
  XAU: "vàng (XAU)",
  XCD: "đô la Caribe Đông",
  XOF: "franc CFA Tây Phi",
  XPD: "paladi (XPD)",
  XPF: "franc CFP",
  XPT: "platinum (XPT)",
  YER: "rial Yemen",
  ZAR: "rand Nam Phi",
  ZMW: "kwacha Zambia",
  ZWL: "đô la Zimbabwe"
}

function toUpperFirstLetter(s: string): string {
  if (!s || typeof s !== "string") {
    return s
  }
  return s.charAt(0).toUpperCase() + s.slice(1)
}

function getUnits(words: string, number: number): string {
  const units = ["", " một", " hai", " ba", " bốn", " năm", " sáu", " bảy", " tám", " chín"]
  const units2 = ["", " mốt", " hai", " ba", " tư", " lăm", " sáu", " bảy", " tám", " chín"]
  if (words.slice(-4) === "mươi") {
    return units2[number]
  }
  if (words.slice(-4) === "trăm") {
    return ` linh${units2[number]}`
  }
  return units[number]
}

function convertHundredsToWords(number: number): string {
  const teens = [" mười", " mười một", " mười hai", " mười ba", " mười bốn", " mười lăm", " mười sáu", " mười bảy", " mười tám", " mười chín"]
  const tens = ["", "", " hai mươi", " ba mươi", " bốn mươi", " năm mươi", " sáu mươi", " bảy mươi", " tám mươi", " chín mươi"]

  if (number === 0) {
    return ""
  }

  let words = ""
  if (number >= 100) {
    words += `${getUnits(words, Math.floor(number / 100))} trăm`
    number = number % 100
  }
  if (number >= 20) {
    words += tens[Math.floor(number / 10)]
    number = number % 10
  } else if (number >= 10) {
    words += teens[number - 10]
    return words.trim()
  }
  if (number > 0) {
    words += getUnits(words, number)
  }
  return words.trim()
}

function splitNumberToGroups(numStr: string): number[] {
  // Bỏ leading zeros
  numStr = numStr.replace(/^0+/, "") || "0"

  const groups: number[] = []
  let i = numStr.length
  while (i > 0) {
    const start = Math.max(0, i - 3)
    groups.unshift(parseInt(numStr.substring(start, i), 10))
    i = start
  }
  return groups
}

function convertAmountToWords(amount: number | string, currency: string = "VND"): string {
  if (amount === null || amount === undefined || amount === "") {
    return ""
  }

  let s = String(amount).trim()
  s = s.replace(/\s+/g, "")

  if (s.indexOf(",") > -1 && s.indexOf(".") === -1) {
    s = s.replace(",", ".")
  } else {
    s = s.replace(/(?<=\d)[,](?=\d{3}\b)/g, "")
  }

  let isNegative = false
  if (s.charAt(0) === "-") {
    isNegative = true
    s = s.slice(1)
  }

  const parts = s.split(".")
  const wholeStr = parts[0] || "0"
  const decimalStr = parts[1] ? parts[1].replace(/0+$/, "") : ""

  // Xử lý phần nguyên bằng split chuỗi
  const wholeGroups = splitNumberToGroups(wholeStr)
  const units = ["", " nghìn", " triệu", " tỷ"]
  let wholeWords = ""

  if (wholeGroups.length === 1 && wholeGroups[0] === 0) {
    wholeWords = "Không"
  } else {
    let unitIndex = wholeGroups.length - 1
    for (let i = 0; i < wholeGroups.length; i++) {
      const part = wholeGroups[i]
      if (part > 0) {
        wholeWords += `${convertHundredsToWords(part) + units[unitIndex]} `
      }
      unitIndex--
    }
    wholeWords = wholeWords.trim()
  }

  // Xử lý phần thập phân
  let decimalWords = ""
  if (decimalStr) {
    const decimalGroups = splitNumberToGroups(decimalStr)
    let unitIndexDec = decimalGroups.length - 1
    for (let j = 0; j < decimalGroups.length; j++) {
      const dpart = decimalGroups[j]
      if (dpart > 0) {
        decimalWords += `${convertHundredsToWords(dpart) + units[unitIndexDec]} `
      }
      unitIndexDec--
    }
    decimalWords = decimalWords.trim()
  }

  const currencyPart = currencyExchange[currency] || currency
  const prefix = isNegative ? `Âm ${wholeWords}` : toUpperFirstLetter(wholeWords)

  if (decimalWords) {
    if (currency === "VND") {
      return `${prefix} phẩy ${decimalWords} ${currencyPart}`.trim()
    } else {
      return `${prefix} ${currencyPart} và ${decimalWords} xu`.trim()
    }
  }
  return `${prefix} ${currencyPart}`.trim()
}

export { convertAmountToWords, convertHundredsToWords }
