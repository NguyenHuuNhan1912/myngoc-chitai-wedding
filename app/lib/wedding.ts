/** Toàn bộ nội dung thiệp nằm ở đây. Sửa chữ, giờ, địa điểm chỉ cần sửa file này. */

export const wedding = {
  bride: { short: "Mỹ Ngọc", full: "Nguyễn Thị Mỹ Ngọc", rank: "Út nữ" },
  groom: { short: "Chí Tài", full: "Ngô Chí Tài", rank: "Trưởng nam" },
  brideFamily: {
    label: "Nhà gái",
    father: "Ông Nguyễn Văn Xách",
    mother: "Bà Nguyễn Thị Hạnh",
    address: ["Ấp Hòa Đông, Xã Phú Hòa", "An Giang"],
  },
  groomFamily: {
    label: "Nhà trai",
    father: "Ông Ngô Văn Út",
    mother: "Bà Nguyễn Thị Hoa",
    address: ["Ấp An Thạnh, Xã Ba Chúc", "An Giang"],
  },
  hosts: "Nguyễn Văn Xách\u00a0– Nguyễn Thị Hạnh",
  start: "2026-12-19T09:30:00+07:00",
  end: "2026-12-19T12:00:00+07:00",
  weekday: "Thứ Bảy",
  date: "19 . 12 . 2026",
  time: "09:30",
  lunar: "Nhằm ngày 11 tháng 11 năm Bính Ngọ",
  venue: "Tư Gia",
  address: "Ấp Hòa Đông, Xã Phú Hòa, An Giang",
} as const

export const coupleName = `${wedding.bride.short} & ${wedding.groom.short}`

export type TimelineItem = {
  icon: "welcome" | "hy" | "toast" | "heart"
  /** Để null nếu chưa chốt giờ: trang sẽ tự ẩn dòng giờ. */
  time: string | null
  name: string
  desc: string
  highlight?: boolean
}

export const timeline: TimelineItem[] = [
  {
    icon: "welcome",
    time: null,
    name: "Đón khách",
    desc: "Gia đình nhà gái đón tiếp Quý khách tại tư gia.",
  },
  {
    icon: "hy",
    time: null,
    name: "Lễ Vu Quy",
    desc: "Lễ gia tiên, ra mắt và nhận lời chúc phúc của hai họ.",
  },
  {
    icon: "toast",
    time: "09:30",
    name: "Tiệc chung vui",
    desc: "Khai tiệc, cùng nâng ly chúc mừng đôi uyên ương.",
    highlight: true,
  },
  {
    icon: "heart",
    time: null,
    name: "Tiễn dâu",
    desc: "Tiễn cô dâu về nhà chồng trong niềm vui của hai gia đình.",
  },
]

export type Chapter = {
  mark: string
  /** Để null nếu chưa có tháng năm: trang sẽ tự ẩn. */
  when: string | null
  title: string
  text: string
}

export const chapters: Chapter[] = [
  {
    mark: "01",
    when: null,
    title: "Lần đầu gặp gỡ",
    text: "Một cuộc gặp tưởng chừng tình cờ, để rồi hai người xa lạ bắt đầu viết chung một câu chuyện.",
  },
  {
    mark: "02",
    when: null,
    title: "Lời hẹn ước",
    text: "Qua bao mùa nắng mưa, hai trái tim tìm thấy nhau và hẹn cùng nhau đi hết chặng đường dài.",
  },
  {
    mark: "hy",
    when: "19 · 12 · 2026",
    title: "Về chung một nhà",
    text: "Trước sự chứng giám của hai họ, chúng mình chính thức nên duyên vợ chồng.",
  },
]

export const letter = [
  "Có những điều chẳng thể nói hết bằng lời — như niềm hạnh phúc khi tìm thấy nhau giữa cuộc đời rộng lớn. Và rồi, chúng mình đã quyết định nắm tay nhau bước sang một chương mới.",
  "Ngày 19 tháng 12 năm 2026, tại tư gia ở Ấp Hòa Đông, Xã Phú Hòa, An Giang, chúng mình rất mong được đón bạn — người đã luôn yêu thương, đồng hành và dõi theo chúng mình.",
  "Sự hiện diện và lời chúc phúc của bạn sẽ là món quà ý nghĩa nhất cho ngày trọng đại này.",
]

const enc = encodeURIComponent
const title = `Lễ Vu Quy · ${coupleName}`
const place = `${wedding.venue}, ${wedding.address}`
const about = `Trân trọng kính mời Quý khách đến dự tiệc chung vui Lễ Vu Quy của ${wedding.bride.full} & ${wedding.groom.full}. ${wedding.lunar}.`
const stamp = (iso: string) =>
  new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "")

const ics = [
  "BEGIN:VCALENDAR",
  "VERSION:2.0",
  "PRODID:-//MyNgoc-ChiTai//Wedding//VI",
  "CALSCALE:GREGORIAN",
  "METHOD:PUBLISH",
  "BEGIN:VEVENT",
  "UID:myngoc-chitai-20261219@thiepcuoi",
  "DTSTAMP:20261216T000000Z",
  `DTSTART:${stamp(wedding.start)}`,
  `DTEND:${stamp(wedding.end)}`,
  `SUMMARY:${title}`,
  `LOCATION:${place.replace(/,/g, "\\,")}`,
  `DESCRIPTION:${about.replace(/,/g, "\\,")}`,
  "BEGIN:VALARM",
  "TRIGGER:-P1D",
  "ACTION:DISPLAY",
  `DESCRIPTION:Ngày mai là ${title}`,
  "END:VALARM",
  "END:VEVENT",
  "END:VCALENDAR",
].join("\r\n")

export const links = {
  map: `https://www.google.com/maps/search/?api=1&query=${enc(wedding.address)}`,
  google: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${enc(title)}&dates=${stamp(wedding.start)}/${stamp(wedding.end)}&details=${enc(about)}&location=${enc(place)}`,
  outlook: `https://outlook.live.com/calendar/0/action/compose?subject=${enc(title)}&startdt=${enc(wedding.start)}&enddt=${enc(wedding.end)}&location=${enc(place)}&body=${enc(about)}`,
  ics: `data:text/calendar;charset=utf-8,${enc(ics)}`,
}
