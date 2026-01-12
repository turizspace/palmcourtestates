"use client";
import contactsData from "../data/contacts.json";

function formatTel(num: string) {
  // Convert local Kenyan number like 0745321611 to +254745321611
  if (!num) return num;
  const cleaned = num.replace(/[^0-9+]/g, "");
  if (cleaned.startsWith("+")) return cleaned;
  if (cleaned.startsWith("0")) return `+254${cleaned.slice(1)}`;
  return cleaned;
}

export default function ContactInfo() {
  const contacts = (contactsData as any).contacts || [];
  if (!contacts.length) return null;

  return (
    <div className="mt-6 rounded-2xl border border-gray-200 p-6 bg-white shadow-sm max-w-md">

      {contacts.map((c: any) => (
        <div key={c.name} className="mt-5">
          <div className="font-medium text-gray-900 text-lg">{c.name}</div>
          <div className="text-sm text-gray-600 mt-1">{c.note}</div>

          <div className="mt-4 flex flex-col gap-3">
            {c.phones?.map((p: string) => (
              <a
                key={p}
                href={`tel:${formatTel(p)}`}
                className="flex items-center justify-center gap-3 rounded-full bg-[#0b3d91] text-white px-4 py-3 text-sm font-medium shadow-sm hover:opacity-95"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 0 1 2-2h2.5a1 1 0 0 1 1 .75L9 7.5a1 1 0 0 1-.25 1L7.5 10a11 11 0 0 0 6.5 6.5l1.5-1.25a1 1 0 0 1 1-.25l3.75 1.5A1 1 0 0 1 21 21V23a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z" />
                </svg>
                Call {p}
              </a>
            ))}

            <div className="flex items-center gap-2">
              {c.facebook && (
                <a
                  href={c.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm hover:bg-gray-50"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22 12.072C22 6.484 17.523 2 12 2S2 6.484 2 12.072C2 17.036 5.657 21.128 10.438 21.95v-6.96H7.898v-2.918h2.54V9.845c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.47h-1.26c-1.242 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.918h-2.33v6.96C18.343 21.128 22 17.036 22 12.072z" />
                  </svg>
                  Facebook
                </a>
              )}

              {c.instagram && (
                <a
                  href={c.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm hover:bg-gray-50"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-pink-500" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.5A4.5 4.5 0 1 0 16.5 13 4.5 4.5 0 0 0 12 8.5zM18 7.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
                  </svg>
                  Instagram
                </a>
              )}
            </div>
          </div>
        </div>
      ))}

    </div>
  );
}
