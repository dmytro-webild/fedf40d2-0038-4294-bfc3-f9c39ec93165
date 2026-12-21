import { Outlet } from "react-router-dom";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="silver" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMonogramSilver
          brand="Clínica Mis Provincias"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NlIN2ZeUtrx51Yhy2zyykPo1JT/uploaded-1797867936000-zwaqjep6.png"
          navItems={[
            {
              name: "Inicio",
              href: "#hero"
            },
            {
              name: "Nosotros",
              href: "#about"
            },
            {
              name: "Servicios",
              href: "#services"
            },
            {
              name: "Galería",
              href: "#gallery"
            },
            {
              name: "Opiniones",
              href: "#testimonial"
            },
            {
              name: "Contacto",
              href: "#contact-form-portrait"
            }
          ]}
          primaryButton={{
            text: "Atención Médica",
            href: "#contact-form-portrait"
          }}
          contact={[
            {
              label: "contacto@clinicamisprovincias.com",
              href: "mailto:contacto@clinicamisprovincias.com"
            },
            {
              label: "231-1742",
              href: "tel:2311742"
            },
            {
              label: "Lun-Sáb: 8:00 a.m. - 9:00 p.m.",
              href: "#faq-two-voice-accordion"
            },
            {
              label: "Dom: 9:00 a.m. - 6:00 p.m.",
              href: "#faq-two-voice-accordion"
            },
            {
              label: "C. Milla 8, Panamá",
              href: "#contact-form-portrait"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="silver" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterTabPanel
          brand="Clínica Mis Provincias"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NlIN2ZeUtrx51Yhy2zyykPo1JT/uploaded-1797867936000-zwaqjep6.png"
          titleHeavy="Atención médica"
          titleSerif="de calidad en Panamá."
          imageSrc="https://img.b2bpic.net/free-photo/stethoscope-clipboard-doctor-s-uniform-white-neat-wooden-desk_1387-475.jpg?_wi=2"
          imageAlt="Equipo médico en Clínica Mis Provincias"
          pagesTitle="Navegación"
          pages={[
            {
              label: "Inicio",
              href: "#hero"
            },
            {
              label: "Nosotros",
              href: "#about"
            },
            {
              label: "Servicios",
              href: "#services"
            },
            {
              label: "Galería",
              href: "#gallery"
            },
            {
              label: "Contacto",
              href: "#contact-form-portrait"
            }
          ]}
          socialsTitle="Contacto y Horarios"
          socials={[
            {
              label: "Lun - Sáb: 8:00 a.m. - 9:00 p.m.",
              href: "#faq-two-voice-accordion"
            },
            {
              label: "Dom: 9:00 a.m. - 6:00 p.m.",
              href: "#faq-two-voice-accordion"
            },
            {
              label: "Llamar al 231-1742",
              href: "tel:2311742"
            },
            {
              label: "C. Milla 8, Panamá",
              href: "#contact-form-portrait"
            }
          ]}
          buttonText="Llamar al 231-1742"
          buttonHref="tel:2311742"
          legal={[
            {
              label: "© 2026 Clínica Mis Provincias. Todos los derechos reservados.",
              href: "#"
            },
            {
              label: "Políticas de Privacidad",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
