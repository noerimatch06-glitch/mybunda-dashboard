import "./globals.css";
import Sidebar from "../components/Sidebar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div style={{ display: "flex" }}>
          <Sidebar />

          <div style={{ padding: "20px", flex: 1 }}>{children}</div>
        </div>
      </body>
    </html>
  );
}
