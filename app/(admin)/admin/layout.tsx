import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Poppins, Geist_Mono } from "next/font/google";
import "../../globals.css";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { logout } from "./action";
import Image from "next/image";
import Link from "next/link";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PT. Astama Ardhi Natha",
  description: "Website resmi PT. Astama Ardhi Natha",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="id"
      className={`${poppins.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <SidebarProvider>
          <Sidebar className="admin-sidebar">
            <SidebarContent className="w-64 border-r">
              <SidebarGroup>
                <div className="flex justify-center py-6">
                  <Image
                    src="/images/logo-astama-no-bg.png"
                    alt="Logo PT. Astama Ardhi Natha"
                    width={110}
                    height={110}
                    priority
                    className="object-contain"
                  />
                </div>
                <SidebarGroupLabel className="justify-center text-white font-bold text-md mb-6">
                  PT. ASTAMA ARDHI NATHA
                </SidebarGroupLabel>
                <SidebarMenu className="space-y-2 text-sm">
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <Link href="/admin">Dashboard</Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <Link href="/admin/services">Product & Jasa</Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <Link href="/admin/values">Nilai Perusahaan</Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <Link href="/admin/profiles">Profil Perusahaan</Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <Link href="/messages">Pesan</Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <form action={logout}>
                      <SidebarMenuButton type="submit">
                        <span>Logout</span>
                      </SidebarMenuButton>
                    </form>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>

          <SidebarInset>
            <header className="flex h-14 items-center px-4">
              <SidebarTrigger />
            </header>

            <main className="p-6">{children}</main>
          </SidebarInset>
        </SidebarProvider>
      </body>
    </html>
  );
}
