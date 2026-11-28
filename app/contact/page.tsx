import PageHeader from "@/components/PageHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AlarmClock, ArrowRight, Mail, MapPinned, Phone } from "lucide-react";

export default function Contact() {
  return (
    <div className="w-full">
      <PageHeader
        title="Kontak Kami"
        subtitle="Hubungi kami untuk mendapatkan informasi lebih lanjut mengenai layanan dan kebutuhan bisnis Anda. Tim kami siap membantu dan memberikan solusi terbaik."
      />

      <div className="flex flex-col lg:flex-row items-stretch gap-6 p-3 mx-4 mb-3">
        <div className="flex flex-2 flex-col gap-5 py-3 pl-6">
          <div className="flex items-start gap-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-md">
              <MapPinned size={18} color="#CFAA59" />
            </div>

            <div>
              <h3 className="text-sm font-semibold">Alamat</h3>
              <p className="text-xs leading-relaxed">
                Dusun Krajan RT/RW 005/003 <br />
                Ds. Bhinor, Kec. Paiton, <br />
                Kab. Probolinggo, Prov. Jawa Timur
              </p>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-md">
              <Mail size={18} color="#CFAA59" />
            </div>

            <div>
              <h3 className="text-sm font-semibold">Email</h3>
              <p className="text-xs break-all">ptastamaardhinatha@gmail.com</p>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-md">
              <Phone size={18} color="#CFAA59" />
            </div>

            <div>
              <h3 className="text-sm font-semibold">Phone</h3>
              <p className="text-xs">0812-4984-9994</p>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-md">
              <AlarmClock size={18} color="#CFAA59" />
            </div>

            <div>
              <h3 className="text-sm font-semibold">Jam Operasional</h3>
              <p className="text-xs">Senin - Jumat: 08.00 - 16.00 WIB</p>
            </div>
          </div>
        </div>

        <div className="flex-3">
          <Card className="h-full rounded-2xl border-gray-300 bg-gray-100 shadow-md">
            <CardHeader className="px-6">
              <CardTitle className="text-base font-semibold">
                Kirim Pesan
              </CardTitle>

              <CardDescription className="text-xs">
                Silahkan isi form dibawah ini, kami akan segera menghubungi
                Anda.
              </CardDescription>
            </CardHeader>

            <CardContent className="px-6">
              <form className="space-y-3">
                <div className="flex gap-3">
                  <div className="flex-1 space-y-1">
                    <Label htmlFor="name" className="text-xs">
                      Nama Lengkap
                    </Label>
                    <Input
                      id="name"
                      placeholder="Masukkan nama anda"
                      className="h-8 bg-white text-xxs"
                    />
                  </div>

                  <div className="flex-1 space-y-1">
                    <Label htmlFor="company" className="text-xs">
                      Nama Perusahaan
                    </Label>
                    <Input
                      id="company"
                      placeholder="Nama perusahaan"
                      className="h-8 bg-white text-xxs"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-1 space-y-1">
                    <Label htmlFor="phone" className="text-xs">
                      No. HP/WA
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Masukkan nomor"
                      className="h-8 bg-white text-xxs"
                    />
                  </div>

                  <div className="flex-1 space-y-1">
                    <Label htmlFor="email" className="text-xs">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Masukkan email"
                      className="h-8 bg-white text-xxs"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <Label htmlFor="message" className="text-xs">
                    Pesan
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Tulis pesan anda disini..."
                    className="min-h-18 resize-none bg-white text-xxs"
                  />
                </div>

                <button
                  type="button"
                  className="flex items-center gap-2 rounded-full bg-[#CFAA59] px-6 py-2 text-xs font-medium text-white transition hover:bg-[#B99546]"
                >
                  Kirim Pesan
                  <ArrowRight size={14} />
                </button>
              </form>
            </CardContent>
          </Card>
        </div>

        <Card className=" flex-2 relative mx-auto w-full max-w-sm overflow-hidden pt-0">
          <iframe
            src="https://maps.google.com/maps?q=-7.7159014,113.5545546&z=16&output=embed"
            width="100%"
            className="h-55 border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            title="PT. Astama Ardhi Natha Location"
          />
          <CardHeader>
            <CardTitle>Lokasi Kami</CardTitle>
            <CardDescription>
              <a
                href="https://maps.app.goo.gl/CxDVcqb3wBHqeCdV6"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#CFAA59] transition-colors text-sm"
              >
                Dusun Krajan RT/RW 005/003, Ds. Bhinor, Kec. Paiton, Kab.
                Probolinggo, Prov. Jawa Timur.
              </a>
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
