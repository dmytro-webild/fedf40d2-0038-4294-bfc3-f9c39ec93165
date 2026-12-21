import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import ServicesSplitCoverSlide from "@/components/sections/features/ServicesSplitCoverSlide";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import MetricsSignatureCount from "@/components/sections/metrics/MetricsSignatureCount";
import TestimonialFanStack from "@/components/sections/testimonial/TestimonialFanStack";
import FaqTwoVoiceAccordion from "@/components/sections/faq/FaqTwoVoiceAccordion";
import ContactFormPortrait from "@/components/sections/contact/ContactFormPortrait";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import LoaderMonogramDraw from "@/components/loaders/LoaderMonogramDraw";

export default function HomePage() {
  return (
    <>
      <ContourLinesBackground
        className="text-foreground/8"
      />

      <LoaderMonogramDraw
        label="Clínica Mis Provincias"
        onComplete={() => {}}
      />

      <div id="hero" data-webild-section="HeroShrinkSignedCard" data-webild-section-id="HeroShrinkSignedCard-1" data-section="hero" data-scene>
        <HeroShrinkSignedCard
          introDelay={2.6}
          eyebrow="Cuidado médico integral"
          title="Clínica Mis Provincias"
          serifTitle="Salud de confianza en Panamá"
          primaryButton={{
            text: "Ver servicios",
            href: "#services"
          }}
          secondaryButton={{
            text: "Contacto",
            href: "#contact-form-portrait"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/stethoscope-clipboard-doctor-s-uniform-white-neat-wooden-desk_1387-475.jpg?_wi=1"
          imageAlt="stethoscope and uniform on desk"
          marquee={[
            "Lun-Sáb: 8:00 a.m. – 9:00 p.m. · Dom: 9:00 a.m. – 6:00 p.m.",
            "Salud de confianza para tu familia"
          ]}
          ariaLabel="Sección principal de Clínica Mis Provincias"
        />
      </div>

      <div id="about" data-webild-section="AboutTwoVoiceStatement" data-webild-section-id="AboutTwoVoiceStatement-1" data-section="about">
        <AboutTwoVoiceStatement
          monogram="CMP"
          label="Nuestro compromiso"
          text="Cada paciente en nuestra clínica recibe una atención rápida, cálida y humana."
          serifWords={[
            "cálida",
            "humana"
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesSplitCoverSlide" data-webild-section-id="ServicesSplitCoverSlide-1" data-section="services" data-scene>
        <ServicesSplitCoverSlide
          items={[
            {
              serif: "Tu",
              title: "SALUD",
              description: "Atención de medicina general y especialidades médicas en Panamá.",
              imageSrc: "https://img.b2bpic.net/free-photo/focused-doctor-filling-papers_23-2147896132.jpg",
              imageAlt: "Focused doctor filling papers",
              href: "#contact-form-portrait",
              linkText: "Contacto"
            },
            {
              serif: "Área",
              title: "ANÁLISIS",
              description: "Servicio de laboratorio clínico e inyectables con resultados rápidos.",
              imageSrc: "https://img.b2bpic.net/free-photo/female-general-practitioner-giving-bad-worrying-news-elderly-man_482257-126971.jpg",
              imageAlt: "Female general practitioner giving bad worrying news to elderly man",
              href: "#services",
              linkText: "Ver más"
            }
          ]}
          coverImageSrc="https://img.b2bpic.net/free-photo/glasses-notebook-near-medical-supplies_23-2147796474.jpg"
          coverImageAlt="Glasses and notebook near medical supplies"
          caption="Milla 8, Panamá · 2026"
          linkText="Servicios"
        />
      </div>

      <div id="gallery" data-webild-section="LiquidGlassCarousel" data-webild-section-id="LiquidGlassCarousel-1" data-section="gallery">
        <LiquidGlassCarousel
          eyebrow="CLÍNICA MIS PROVINCIAS · MILLA 8"
          titleHeavy="NUESTRA"
          titleSerif="Galería Médica"
          description="Explora nuestras instalaciones, áreas de atención, laboratorio clínico e inyectables en Panamá a través de nuestro visor de lente cristalina."
        />
      </div>

      <div id="metrics-signature-count" data-webild-section="MetricsSignatureCount" data-webild-section-id="MetricsSignatureCount-1" data-section="metrics-signature-count">
        <MetricsSignatureCount
          title="RESULTADOS"
          serifTitle="Nuestros números"
          description="Comprometidos con la excelencia y la confianza de nuestros pacientes en Panamá."
          items={[
            {
              value: 10,
              suffix: "k+",
              label: "Pacientes atendidos"
            },
            {
              value: 15,
              suffix: "+",
              label: "Especialidades médicas"
            },
            {
              value: 98,
              suffix: "%",
              label: "Satisfacción de pacientes"
            },
            {
              value: 7,
              suffix: " días",
              label: "Lun-Sáb 8am-9pm · Dom 9am-6pm"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialFanStack" data-webild-section-id="TestimonialFanStack-1" data-section="testimonial">
        <TestimonialFanStack
          monogram="Clínica Mis Provincias"
          heavyTitle="Opiniones"
          serifTitle="de pacientes"
          items={[
            {
              quote: "Excelente variedad de servicios y atención rápida.",
              name: "Jorge Bennett",
              role: "Paciente",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-hands-using-disinfectant_23-2148814209.jpg",
              imageAlt: "hands using disinfectant"
            },
            {
              quote: "Muy buena vigilancia y centro comercial con farmacias.",
              name: "Joseph Figuera",
              role: "Paciente",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-various-medical-equipment_23-2149283890.jpg",
              imageAlt: "various medical equipment on table"
            },
            {
              quote: "Atención excelente, personal muy amable.",
              name: "David Pineda",
              role: "Paciente",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-nurses-working-together_52683-98096.jpg",
              imageAlt: "nurses working together at desk"
            },
            {
              quote: "Servicio eficiente y instalaciones muy limpias.",
              name: "Ana R.",
              role: "Paciente",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-doctor-using-digital-tablet-clinic_107420-74001.jpg",
              imageAlt: "Smiling doctor using digital tablet at clinic"
            },
            {
              quote: "Recomiendo los laboratorios, resultados rápidos.",
              name: "Marcos D.",
              role: "Paciente",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-patient-man-looking-into-camera-waiting-doctors-start-stomatology-surgery-sitting-dental-chair_482257-4877.jpg",
              imageAlt: "Closeup of patient man looking into camera waiting for doctors to start stomatology surgery sitting on dental chair"
            },
            {
              quote: "La atención en medicina general fue inmediata y el trato del personal medico fue muy humano.",
              name: "Camila Torres",
              role: "Paciente",
              imageSrc: "https://img.b2bpic.net/free-photo/young-cute-female-posing-indoor_344912-984.jpg",
              imageAlt: "Young cute female posing indoor"
            },
            {
              quote: "Excelente servicio de inyectables y laboratorio en Panamá, muy recomendado por su rapidez.",
              name: "Sergio Castillo",
              role: "Paciente",
              imageSrc: "https://img.b2bpic.net/free-photo/senior-man-with-grey-hair-standing-by-business-blackboard-smiling-friendly-offering-handshake-as-greeting-welcoming-successful-business_839833-32623.jpg",
              imageAlt: "Senior man with grey hair standing by business blackboard smiling friendly offering handshake as greeting and welcoming successful business"
            }
          ]}
        />
      </div>

      <div id="faq-two-voice-accordion" data-webild-section="FaqTwoVoiceAccordion" data-webild-section-id="FaqTwoVoiceAccordion-1" data-section="faq-two-voice-accordion">
        <FaqTwoVoiceAccordion
          titleHeavy="Preguntas"
          titleSerif="Frecuentes"
          description="Estamos aquí para asistirte en todo lo que necesites sobre nuestros servicios médicos."
          linkText="Contáctanos"
          items={[
            {
              title: "¿Cuáles son los horarios de atención?",
              description: "Atendemos de lunes a sábado de 8:00 a.m. a 9:00 p.m. y los domingos de 9:00 a.m. a 6:00 p.m."
            },
            {
              title: "¿Atienden urgencias?",
              description: "Brindamos atención ambulatoria general."
            },
            {
              title: "¿Necesito cita?",
              description: "Para especialidades recomendamos programar su visita."
            }
          ]}
        />
      </div>

      <div id="contact-form-portrait" data-webild-section="ContactFormPortrait" data-webild-section-id="ContactFormPortrait-1" data-section="contact-form-portrait">
        <ContactFormPortrait
          heavyTitle="Contáctanos"
          serifTitle="Atención Rápida"
          description="Horarios: Lunes a Sábado de 8:00 a.m. a 9:00 p.m. | Domingos de 9:00 a.m. a 6:00 p.m. Ubicados en C. Milla 8, Panamá."
          fields={[
            {
              name: "name",
              label: "Nombre completo",
              type: "text",
              required: true
            },
            {
              name: "phone",
              label: "Teléfono",
              type: "tel",
              required: true
            },
            {
              name: "email",
              label: "Correo electrónico",
              type: "email",
              required: false
            },
            {
              name: "message",
              label: "Consulta o mensaje",
              type: "textarea",
              required: true
            }
          ]}
          submitText="Enviar consulta"
          successText="Gracias. Le responderemos a la brevedad."
          sendingText="Enviando..."
          errorText="Error al enviar, intente de nuevo"
        />
      </div>
    </>
  );
}
