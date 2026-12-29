import { getCollection } from "astro:content";
import type { APIContext } from "astro";

const SITE = "https://www.sabatech.dev";

const pages = [
  ["QA Framework", "/qa-framework", "The first QA framework built for AI-assisted development: automated E2E testing, quality gates and agentic test generation."],
  ["Security Audit", "/security", "Auditorías de seguridad IA para aplicaciones agénticas: OWASP Agentic Apps 2026, EU AI Act, NIST AI RMF, pentesting y vulnerability assessment."],
  ["Orquestación", "/saba-agent-os", "Sistema operativo para agentes de IA: orquestación multi-agente, memoria persistente y pipelines de seguridad."],
  ["Saba LLM Auto-Train", "/saba-llm-auto-train", "Entrenamiento y fine-tuning automatizado de LLMs."],
  ["Saba Agent OS", "/saba-agent-os", "Sistema operativo para agentes de IA."],
  ["Asistente Conversacional", "/asistente-conversacional", "Asistente conversacional de voz 100% offline: pipeline en tiempo real ASR → LLM → TTS."],
  ["Pricing", "/pricing", "Planes y precios de SabaTech."],
  ["About", "/about", "Sobre SabaTech."],
  ["Team", "/team", "El equipo de SabaTech."],
  ["Contacto", "/contact", "Formulario de contacto con SabaTech."],
  ["José Sabarís", "/jose", "Perfil y experiencia de José Manuel Sabarís García."],
  ["Privacidad", "/privacy", "Política de privacidad."],
  ["Términos", "/terms", "Términos y condiciones."],
  ["Cookies", "/cookies", "Política de cookies."],
];

export async function GET({ site }: APIContext) {
  const allPosts = (await getCollection("blog", ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const posts = allPosts.filter((p) => !p.id.startsWith("en/"));
  const enPosts = allPosts.filter((p) => p.id.startsWith("en/"));

  const lines = [
    "# SabaTech",
    "",
    "> SabaTech desarrolla herramientas self-hosted para equipos que llevan LLMs a producción: QA-FRAMEWORK (el primer framework de QA para desarrollo asistido por IA), auditoría de seguridad agéntica (OWASP Agentic Apps 2026, EU AI Act, NIST AI RMF) y orquestación multi-agente. Contenido técnico en español e inglés.",
    "> Última actualización: 2026-12-29.",
    "",
    ...pages.map(([name, path, desc]) => `- [${name}](${SITE}${path}): ${desc}`),
    "",
    "## Blog",
    "",
    ...posts.map((p) => `- [${p.data.title}](${SITE}/blog/${p.id}) (${p.data.pubDate.toISOString().slice(0, 10)}): ${p.data.description}`),
    "",
    "## Blog (English)",
    "",
    ...enPosts.map((p) => {
      const slug = p.id.replace(/^en\//, "");
      return `- [${p.data.title}](${SITE}/en/blog/${slug}) (${p.data.pubDate.toISOString().slice(0, 10)}): ${p.data.description}`;
    }),
    "",
    "## Contacto",
    "",
    `- [RSS del blog](${SITE}/blog/rss.xml): feed completo para suscripción.`,
    `- [English blog RSS](${SITE}/en/blog/rss.xml): full English feed.`,
    "- Contenido generado y verificado por el equipo SabaTech (humano + agentes de IA).",
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
