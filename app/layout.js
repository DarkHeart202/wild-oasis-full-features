import "@/app/_styles/globals.css";
import resolveConfig from "tailwindcss/resolveConfig";
import tailwindConfig from "@/tailwind.config.js";
import { Josefin_Sans } from "next/font/google";

import { Toaster } from "react-hot-toast";

const josefin = Josefin_Sans({ subsets: ["latin"], display: "swap" });
const fullConfig = resolveConfig(tailwindConfig);
const colors = fullConfig.theme.colors;

export const metadata = {
  title: {
    template: "%s / The Wild Oasis",
    default: "Welcome / The Wild Oasis",
  },
  description:
    "Luxurious cabin hotel, located in the heart of the Italian Dolomites, surrounded by beautiful mountains and dark forests",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${josefin.className} bg-primary-950 text-primary-100 min-h-screen flex flex-col`}
      >
        {children}
        <Toaster
          position="top-center"
          gutter={12}
          containerStyle={{ margin: "8px" }}
          toastOptions={{
            style: {
              // 👈 بيقرأ الألوان تلقائياً من tailwind.config.js
              backgroundColor: colors.primary[900],
              color: colors.primary[100],
              border: `1px solid ${colors.primary[800]}`,
              padding: "16px 24px",
              fontSize: "16px",
              maxWidth: "500px",
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: colors.accent[500],
                secondary: colors.primary[900],
              },
            },
            error: {
              duration: 5000,
              style: {
                backgroundColor: colors.primary[900],
                color: colors.accent[200],
                border: `1px solid ${colors.accent[700]}`,
              },
              iconTheme: {
                primary: colors.accent[200],
                secondary: colors.primary[900],
              },
            },
          }}
        />
      </body>
    </html>
  );
}
