
import { AlarmClock, Mail, MapPinned, Phone } from "lucide-react";

type ContactInfo = {
  address: string;
  email: string;
  phone: string;
  operationalDayStart: string;
  operationalDayEnd: string;
  operationalHourStart: string;
  operationalHourEnd: string;
};

type ContactSectionProps = {
  contact: ContactInfo;
};

export function ContactSection({ contact }: ContactSectionProps) {
  const contactItems = [
    {
      label: "Alamat",
      value: contact.address,
      icon: MapPinned,
    },
    {
      label: "Email",
      value: contact.email,
      icon: Mail,
    },
    {
      label: "No. HP/WA",
      value: contact.phone,
      icon: Phone,
    },
    {
      label: "Jam Operasional",
      value: `${contact.operationalDayStart} - ${contact.operationalDayEnd} : ${contact.operationalHourStart} - ${contact.operationalHourEnd} WIB`,
      icon: AlarmClock,
    },
  ];

  return (
    <div className="flex flex-col gap-7 py-3 pl-6">
      {contactItems.map((item) => {
        const Icon = item.icon;

        return (
          <div key={item.label} className="flex items-start gap-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-md">
              <Icon size={20} color="#CFAA59" />
            </div>

            <div className="min-w-0">
              <h3 className="text-sm font-semibold">
                {item.label}
              </h3>

              <p className="text-sm leading-relaxed break-words">
                {item.value}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
