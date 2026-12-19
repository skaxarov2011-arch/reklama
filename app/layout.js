import "./globals.css";

export const metadata = {
  title: "AvtoBozor.uz — O‘zbekistondagi avtomobil bozori",
  description:
    "O‘zbekistonda avtomobil xarid qilish va sotishning ishonchli manzili. Tekshirilgan avtomobil e’lonlarini toping.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  );
}
