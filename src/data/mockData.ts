import type { Domain, OpportunityStatus, Priority, Level } from "../types";

export const statusLabels: Record<OpportunityStatus, string> = {
  brainstorming: "Brainstorming Interno",
  presentacion: "En Presentacion",
  validado: "Validado con Cliente",
  ejecucion: "En Ejecucion",
};

export const statusTone: Record<OpportunityStatus, string> = {
  brainstorming: "bg-sky-500",
  presentacion: "bg-amber-400",
  validado: "bg-emerald-400",
  ejecucion: "bg-violet-400",
};

export const priorityLabels: Record<Priority, string> = {
  critical: "Critico",
  high: "Alto",
  medium: "Medio",
};

export const levelLabels: Record<Level, string> = {
  alto: "Alto",
  medio: "Medio",
  bajo: "Bajo",
};

export const domains: Domain[] = [
  {
    id: "flight-operations",
    title: "Flight Operations",
    subtitle: "Objetivos estrategicos y oportunidades para estabilidad operacional.",
    accent: "#3B82F6",
    krs: [
      {
        id: "fo-cost-flexibility",
        title: "Cost-efficient and Flexibility",
        description:
          "Optimizar consumo, asignacion y resiliencia de recursos operacionales.",
        progress: 72,
        priority: "critical",
        opportunities: [
          {
            id: "fo-cost-1",
            title: "Dynamic turn-around optimizer",
            description:
              "Modelo de decision para ajustar buffers de escala segun rotacion y meteorologia.",
            status: "presentacion",
            impact: "alto",
            effort: "medio",
            owner: "Camila Rojas",
            ownerRole: "Ops Strategy",
            ownerInitials: "CR",
            reviewState: "Discutido",
          },
          {
            id: "fo-cost-2",
            title: "Fuel variance early alerts",
            description:
              "Alertas tempranas sobre desviaciones de consumo por ruta y flota.",
            status: "validado",
            impact: "alto",
            effort: "alto",
            owner: "Mateo Silva",
            ownerRole: "Performance",
            ownerInitials: "MS",
            reviewState: "En seguimiento",
          },
          {
            id: "fo-cost-3",
            title: "Crew reserve rebalance",
            description:
              "Simulador de disponibilidad para reducir reacomodos de ultimo minuto.",
            status: "brainstorming",
            impact: "medio",
            effort: "medio",
            owner: "Paula Vidal",
            ownerRole: "Crew Planning",
            ownerInitials: "PV",
            reviewState: "Pendiente",
          },
        ],
      },
      {
        id: "fo-otp-safety",
        title: "OTP & Regularity Leadership and Safety",
        description:
          "Elevar puntualidad y regularidad sin comprometer estandares de seguridad.",
        progress: 64,
        priority: "high",
        opportunities: [
          {
            id: "fo-otp-1",
            title: "Predictive delay desk",
            description:
              "Priorizacion de vuelos con mayor riesgo de demora en ventanas de conexion.",
            status: "ejecucion",
            impact: "alto",
            effort: "alto",
            owner: "Diego Muñoz",
            ownerRole: "Network Control",
            ownerInitials: "DM",
            reviewState: "Discutido",
          },
          {
            id: "fo-otp-2",
            title: "Safety action traceability",
            description:
              "Panel unico para seguimiento de acciones preventivas por estacion.",
            status: "validado",
            impact: "alto",
            effort: "medio",
            owner: "Antonia Perez",
            ownerRole: "Safety",
            ownerInitials: "AP",
            reviewState: "En seguimiento",
          },
        ],
      },
      {
        id: "fo-recovery",
        title: "Agile and Smooth Recovery",
        description:
          "Reducir friccion en contingencias con decisiones coordinadas y visibles.",
        progress: 58,
        priority: "high",
        opportunities: [
          {
            id: "fo-rec-1",
            title: "Passenger recovery cockpit",
            description:
              "Vista integrada de proteccion, disponibilidad y criticidad comercial.",
            status: "presentacion",
            impact: "alto",
            effort: "alto",
            owner: "Sofia Klein",
            ownerRole: "Customer Recovery",
            ownerInitials: "SK",
            reviewState: "Discutido",
          },
          {
            id: "fo-rec-2",
            title: "Disruption playbook automation",
            description:
              "Activacion guiada de playbooks por escenario operacional.",
            status: "brainstorming",
            impact: "medio",
            effort: "medio",
            owner: "Felipe Duarte",
            ownerRole: "Operations",
            ownerInitials: "FD",
            reviewState: "Pendiente",
          },
        ],
      },
    ],
  },
  {
    id: "technology",
    title: "Tecnologia",
    subtitle: "Objetivos estrategicos y oportunidades para plataformas, datos e IA.",
    accent: "#22C55E",
    krs: [
      {
        id: "tech-platform",
        title: "Reliable Digital Platforms",
        description:
          "Mejorar disponibilidad, observabilidad y velocidad de entrega en plataformas criticas.",
        progress: 69,
        priority: "critical",
        opportunities: [
          {
            id: "tech-platform-1",
            title: "Unified incident command",
            description:
              "Flujo unico para deteccion, ownership y postmortems accionables.",
            status: "ejecucion",
            impact: "alto",
            effort: "medio",
            owner: "Nicolas Bravo",
            ownerRole: "SRE",
            ownerInitials: "NB",
            reviewState: "Discutido",
          },
          {
            id: "tech-platform-2",
            title: "Golden path deployments",
            description:
              "Plantillas de despliegue con politicas, metricas y rollback estandar.",
            status: "validado",
            impact: "medio",
            effort: "medio",
            owner: "Valentina Torres",
            ownerRole: "Platform",
            ownerInitials: "VT",
            reviewState: "En seguimiento",
          },
        ],
      },
      {
        id: "tech-data-ai",
        title: "AI Assisted Decisioning",
        description:
          "Activar casos de IA con datos confiables, trazabilidad y adopcion medible.",
        progress: 61,
        priority: "high",
        opportunities: [
          {
            id: "tech-ai-1",
            title: "Opportunity scoring engine",
            description:
              "Score de impacto, esfuerzo y confianza para priorizar pipeline.",
            status: "presentacion",
            impact: "alto",
            effort: "medio",
            owner: "Ignacio Fuentes",
            ownerRole: "Data Products",
            ownerInitials: "IF",
            reviewState: "Discutido",
          },
          {
            id: "tech-ai-2",
            title: "KR narrative assistant",
            description:
              "Resumen ejecutivo automatico para avances, riesgos y bloqueos.",
            status: "brainstorming",
            impact: "medio",
            effort: "bajo",
            owner: "Laura Mejias",
            ownerRole: "AI Enablement",
            ownerInitials: "LM",
            reviewState: "Pendiente",
          },
        ],
      },
      {
        id: "tech-cyber",
        title: "Secure and Compliant Growth",
        description:
          "Escalar iniciativas digitales con controles de seguridad integrados desde el inicio.",
        progress: 55,
        priority: "high",
        opportunities: [
          {
            id: "tech-sec-1",
            title: "Third-party risk fast lane",
            description:
              "Evaluacion acelerada de proveedores con reglas por criticidad.",
            status: "validado",
            impact: "alto",
            effort: "medio",
            owner: "Renata Lagos",
            ownerRole: "Cybersecurity",
            ownerInitials: "RL",
            reviewState: "En seguimiento",
          },
          {
            id: "tech-sec-2",
            title: "Automated evidence vault",
            description:
              "Repositorio de evidencia para auditorias con captura continua.",
            status: "presentacion",
            impact: "medio",
            effort: "alto",
            owner: "Javier Ortiz",
            ownerRole: "Governance",
            ownerInitials: "JO",
            reviewState: "Pendiente",
          },
        ],
      },
    ],
  },
];
