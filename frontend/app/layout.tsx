import "./globals.css";

export const metadata = {
  title: "VoltStream Command — Global EV Telemetry",
  description: "Obsidian Pulse Cinematic EV Charging Intelligence Interface",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://api.mapbox.com/mapbox-gl-js/v3.0.0/mapbox-gl.css"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}