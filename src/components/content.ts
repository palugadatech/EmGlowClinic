export const whatsappNumber = '6281214880078'
export const whatsappBase = `https://wa.me/${whatsappNumber}`

export const services = [
  {
    title: 'Facial & Skin Cleansing',
    text: 'Perawatan pembersihan wajah mendalam untuk kulit bersih, cerah, dan segar.',
  },
  {
    title: 'Salmon DNA',
    text: 'Treatment mutakhir untuk mendukung regenerasi sel kulit, kelembapan, dan tampilan awet muda.',
  },
  {
    title: 'Botox & Filler',
    text: 'Prosedur estetika profesional untuk menyamarkan kerutan dan membentuk kontur wajah ideal.',
  },
  {
    title: 'Slimming & Body Contour',
    text: 'Program perawatan pembentukan tubuh untuk membantu mencapai berat dan siluet ideal.',
  },
  {
    title: 'Skincare & Consultation',
    text: 'Konsultasi edukatif bersama dokter ahli serta produk perawatan kulit orisinal berprogres cantik.',
  },
]

export const facilities = [
  'Area ruang tunggu mewah & cozy tiap lantai',
  'Ruang konsultasi dokter yang privat',
  'Ruang treatment bersih dan higienis',
  'Fasilitas mushola estetik',
  'Mini slides untuk area bermain anak',
  'Free snack & drink station',
]

export const testimonials = [
  {
    name: 'User 1',
    period: '5 bulan lalu',
    text: 'Senangnya treatment di sini, tidak hanya nyaman tempatnya tapi juga semua personal dari CS, Terapis, Dokter hingga security semuanya ramah, bikin betah dan balik lagi.',
  },
  {
    name: 'User 2',
    period: 'setahun lalu',
    text: 'Kemarin coba treatment di sini enak banget tempatnya. Cantik, wangi, bersih, staff dan dokternya ramah banget, helpful untuk yang pertama kali kesana.',
  },
  {
    name: 'User 3',
    period: 'setahun lalu',
    text: 'Staffnya ramah sekali, pelayanan ramah, treatment di sini nyaman sekali sampai betah. Terima kasih EmGlow.',
  },
  {
    name: 'User 4',
    period: 'setahun lalu',
    text: 'Nyaman banget treatment di EmGlow, dari awal sampai akhir tidak mengecewakan. CS, dokter, therapist baik, ruang tunggu nyaman, ada cemilan dan free minum.',
  },
]

export function buildWhatsappUrl(message: string) {
  return `${whatsappBase}?text=${encodeURIComponent(message)}`
}
