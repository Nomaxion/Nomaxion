import "./globals.css";

export const metadata = {
  title: "Nomaxion",
  description: "Verification infrastructure",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}