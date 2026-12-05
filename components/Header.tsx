
"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

import { Button } from "./ui/button";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const getLinkClass = (path: string) => {
    return pathname === path
      ? "text-[#C49A42] font-semibold transition"
      : "text-black hover:text-[#C49A42] transition";
  };

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between bg-white px-4 md:px-10 py-3 shadow-sm">
      <Link href="/" className="flex items-center gap-3">
        <Image
          src="/images/logo-astama-no-bg.png"
          alt="Logo PT. Astama Ardhi Natha"
          width={56}
          height={56}
          priority
        />

        <p className="text-sm md:text-base font-bold text-black">
          PT. ASTAMA ARDHI NATHA
        </p>
      </Link>

      <div className="hidden lg:flex items-center gap-6">
        <nav className="flex items-center gap-5 text-sm">
          <Link href="/" className={getLinkClass("/")} > Beranda
          </Link>

          <Link href="/profile" className={getLinkClass("/profile")} > Profil Perusahaan
          </Link>

          <Link href="/vision-mission" className={getLinkClass("/vision-mission")} > Visi Misi & Nilai-nilai
          </Link>

          <Link href="/services" className={getLinkClass("/services")} > Produk & Jasa
          </Link>
        </nav>

        <Link
          href="/contact"
          className={`flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition ${
            pathname === "/kontak"
              ? "bg-[#B88F3C] text-white"
              : "bg-[#D2AA55] text-white hover:bg-[#B88F3C]"
          }`}
        >
          <span>Hubungi Kami</span>
        </Link>
      </div>

      <div className="flex lg:hidden">

        <Drawer
          open={open}
          onOpenChange={setOpen}
          swipeDirection="right"
        >

          <DrawerTrigger
            render={
              <button
                type="button"
                aria-label="Buka menu navigasi"
                className="p-2 text-black"
              >
                <Menu size={28} />
              </button>
            }
          />

          <DrawerContent className="bg-gray-100">

            <DrawerHeader className="bg-white pb-5">

              <div className="flex items-center justify-between">

                <div>
                  <DrawerTitle>
                    Telusuri Halaman
                  </DrawerTitle>

                  <p className="text-sm text-gray-500">
                    Pilih tujuan navigasi Anda
                  </p>
                </div>

                <DrawerClose
                  render={
                    <Button
                      variant="outline"
                      className="rounded-full"
                      aria-label="Tutup menu"
                    >
                      <X />
                    </Button>
                  }
                />

              </div>

            </DrawerHeader>

            <div className="flex flex-col gap-6 px-5 py-6">

              <nav className="flex flex-col gap-5 text-sm">

                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className={getLinkClass("/")} > Beranda
                </Link>

                <Link
                  href="/profile"
                  onClick={() => setOpen(false)}
                  className={getLinkClass("/profile")} > Profil Perusahaan
                </Link>

                <Link
                  href="/vision-mission"
                  onClick={() => setOpen(false)}
                  className={getLinkClass("/vision-mission")} > Visi Misi & Nilai-nilai
                </Link>

                <Link
                  href="/services"
                  onClick={() => setOpen(false)}
                  className={getLinkClass("/services")} > Produk & Jasa
                </Link>
              </nav>

              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-[#D2AA55] px-6 py-3 text-sm font-medium text-white hover:bg-[#B88F3C] transition"
              >
                <span>Hubungi Kami</span>
              </Link>
            </div>
          </DrawerContent>
        </Drawer>
      </div>
    </header>
  );
}
