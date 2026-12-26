import PageHeader from "@/components/PageHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { db, profileTable } from "@/db";
import { MessageForm } from "./MessageForm";
import { ContactSection } from "./ContactSection";
import { Suspense } from "react";

export default function Contact() {
  return (
    <Suspense
      fallback={
        <div className="p-10 text-center">Memuat informasi kontak...</div>
      }
    >
      <ContactContent />
    </Suspense>
  );
}

async function ContactContent() {
  const [contact] = await db
    .select({
      address: profileTable.address,
      email: profileTable.email,
      phone: profileTable.phone,
      operationalDayStart: profileTable.operational_day_start,
      operationalDayEnd: profileTable.operational_day_end,
      operationalHourStart: profileTable.operational_hour_start,
      operationalHourEnd: profileTable.operational_hour_end,
      mapUrl: profileTable.map_url,
      mapIframeUrl: profileTable.map_iframe_url,
    })
    .from(profileTable)
    .orderBy(profileTable.id)
    .limit(1);

  console.log("contact", contact.mapUrl);

  return (
    <div className="w-full">
      <PageHeader
        title="Kontak Kami"
        subtitle="Hubungi kami untuk mendapatkan informasi lebih lanjut mengenai layanan dan kebutuhan bisnis Anda. Tim kami siap membantu dan memberikan solusi terbaik."
        image="/images/Page Header.avif"
      />

      {!contact ? (
        <p className="p-6 text-center text-sm text-gray-500">
          Informasi kontak belum tersedia.
        </p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.5fr_0.8fr] items-stretch gap-6 p-3 mx-4 mb-3">
          <ContactSection contact={contact} />

          <div className="min-w-0">
            <Card className="h-full rounded-2xl border-gray-300 bg-gray-100 shadow-md">
              <CardHeader className="px-6">
                <CardTitle className="text-base font-semibold">
                  Kirim Pesan
                </CardTitle>

                <CardDescription className="text-xs">
                  Silakan isi form di bawah ini, kami akan segera menghubungi
                  Anda.
                </CardDescription>
              </CardHeader>

              <CardContent className="px-6">
                <MessageForm />
              </CardContent>
            </Card>
          </div>

          <Card className="min-w-0 w-full overflow-hidden rounded-2xl shadow-md pt-0">
            <iframe
              src={contact.mapIframeUrl}
              width="100%"
              className="h-55 border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              title="PT. Astama Ardhi Natha Location"
            />

            <CardHeader>
              <CardTitle className="text-base font-semibold">
                Lokasi Kami
              </CardTitle>

              <CardDescription>
                <a
                  href={contact.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors hover:text-[#CFAA59]"
                >
                  {contact.address}
                </a>
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      )}
    </div>
  );
}
