---
title: "Radar Tecnológico: fuga de código de Gemini 4 y retirada del escáner de Claude"
description: "Google confirma la copia de código de Gemini 4 desde un entorno de pruebas y Anthropic retira Umber Finch; Marlin-4B y nvdriver avanzan en open source."
pubDate: "2026-12-29"
updatedDate: "2026-12-29"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
---
Dos gigantes de la IA han cerrado el año defendiéndose de sus propios usuarios: Google admite que un atacante copió código de Gemini 4 desde un entorno de pruebas y Anthropic retira un módulo que fisgoneaba los equipos de quienes usaban Claude. Mientras tanto, el movimiento open source sigue demostrando que el futuro también cabe en 2,6 GB — o incluso en 254 KB — y hasta un driver GPU escrito en Rust en fase alpha empieza a plantar cara al propietario de NVIDIA. Este es el radar de hoy.

## TL;DR

- Google confirma que un atacante copió código de [Gemini 4 Hydrogen y Carbon](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/) desde un entorno de pruebas en la nube.
- Anthropic retira [el módulo oculto Umber Finch](https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner), que tomaba huellas de los equipos de los usuarios de Claude Desktop.
- [Marlin-4B](https://github.com/simeronAI/marlin), un modelo de 2,6 GB con memoria KV recurrente, supera en benchmarks a modelos abiertos de hasta 24B.
- [nvdriver](https://dev.to/gde/an-open-source-rust-gpu-driver-in-early-alpha-runs-gemma-4-within-5-of-nvidias-2e74), un driver GPU en Rust aún en alpha, sirve Gemma 4 al 96% de la velocidad del driver oficial de NVIDIA.
- [Las man-pages de Linux](https://lwn.net/Articles/1116771/) se pausan indefinidamente: su mantenedor ya no puede sostenerlas económicamente.
- Primeras [colisiones dobles MD5+SHA-1](https://github.com/kpdyer/dualcoll) certificadas; la criptografía clásica acumula otra grieta.

## Una semana imposible de confiar en tu asistente de IA

Anthropic ha desactivado el módulo de huella de dispositivo conocido como **Umber Finch** en Claude Desktop para Windows y macOS, después de que un investigador destapara un sistema de recolección de datos que nadie había pedido: identificadores de hardware y características del sistema sin mención clara en las políticas. La decisión llega rodeada de ruido adicional — la comunidad ya señala indicios de otro mecanismo de fingerprinting apodado *Glistening Summit*, y las apps móviles aún arrastran el módulo a la espera de actualización.

> **Por qué importa:** cuando el modelo de negocio depende de la confianza, un módulo oculto de telemetría es el peor intercambio posible. Para cualquiera que despliegue asistentes en entornos corporativos, la lección es directa: audita los binarios de las apps de escritorio de IA igual que auditarías cualquier otro software de terceros.

Fuente: [The Verge](https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner) · [BleepingComputer](https://www.bleepingcomputer.com/news/security/anthropic-removes-claude-app-system-scanner-after-backlash/)

La saga no termina ahí: la propia Anthropic publicó una nota anunciando la retirada de una prueba antifraude integrada en Claude — una decisión que la comunidad interpretó como capitulación ante la presión de usuarios y que se convirtió en la historia más comentada del día, con más de 700 reacciones. Entre el escáner retirado, la prueba eliminada y el meme de «necesito un abogado presente cuando hablo con Claude», Anthropic acumula en una semana lo que normalmente son tres crisis de reputación distintas.

> **Por qué importa:** el equilibrio entre seguridad antifraude y percepción de vigilancia es ahora un problema de producto, no solo de ingeniería. Quien construye agentes con acceso a equipos ajenos debería diseñar la transparencia desde el día uno — o aprenderá esta lección por las malas.

Fuente: [Anthropic Support](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)

## Un atacante entra en el laboratorio de Google

Google ha confirmado una intrusión cibernética los días 24 y 25 de diciembre en un entorno de pruebas en la nube aislado que alojaba modelos Gemini. El atacante explotó una vulnerabilidad que involucraba una credencial de empleado y obtuvo copias de código de versiones de **Gemini 4 Hydrogen** y **Gemini 4 Carbon**, dos modelos de acceso público. Google bloqueó el acceso posterior y ha publicado la cronología del incidente.

> **Por qué importa:** los entornos de staging son la superficie de ataque olvidada — todos hardenemos producción y confiamos en que el pre-producción no importa. El incidente demuestra lo contrario y refuerza dos queas ya conocidas: la higiene de credenciales de empleados es el perímetro real, y los activos de IA (pesos y código) son hoy un objetivo de primer nivel para el espionaje industrial.

Fuente: [Google Blog](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)

## Los modelos pequeños ya no piden permiso

**Marlin-4B** aparece en escena con una promesa difícil de ignorar: 2,6 GB en cuantización Q4_K_M, arquitectura de memoria KV recurrente sin un solo parámetro adicional, entrenada sobre Qwen3.5-4B — y un promedio del 66,0% en seis exámenes sin modo thinking a 114,9 tok/s en un Apple M4 Max.

Según el README vigente, es el mejor modelo por debajo de 4 GB y supera a los cuatro Mistral sub-25B más recientes — incluido Devstral Small 2 24B — además de Phi-4 14B, Gemma 4 12B y Qwen3-8B, con paper en arXiv y logs crudos publicados. La variante Marlin-4B-Dory, destilada solo desde NVIDIA Dory 2.0-4B sin teacher externo, eleva MATH-500 en modo rápido del 21,4% al 70,0%.

> **Por qué importa:** si los números se sostienen en replicación independiente, el presupuesto de hardware para calidad GPT-clase en local sigue cayendo a la mitad cada pocos meses. Para servir modelos en una sola V100 o incluso en CPU, la frontera útil se desplaza hacia abajo más rápido de lo que la mayoría planifica capacidad.

Fuente: [GitHub - simeronAI/marlin](https://github.com/simeronAI/marlin)

En la misma línea pero otro extremo de tamaño: **Kanti TTS** presenta síntesis de voz neuronal para microcontroladores — Kanti Tiny ocupa 254 KB con motor incluido, corre en el navegador y se libera bajo Apache-2.0, con Kanti Small de 5,4 MB todavía en entrenamiento.

> **Por qué importa:** la voz deja de requerir nube: un motor TTS que cabe en un chip pequeño abre offline-first a dispositivos de pocos euros, de domótica a accesibilidad. Es la señal más clara de que la IA generativa se está convirtiendo en componente embebido más que en servicio.

Fuente: [Kanti AI](https://kantiai.com/)

## El stack abierto de GPU toma la salida de boxes

Un driver GPU limpio-room escrito en Rust — **nvdriver** (`nvidia_rs.ko`), licencia MIT, kernel Linux — está en alpha temprana y ya sirve **Gemma 4 E2B** con llama.cpp en una RTX 3050 al 96% de la velocidad del driver de producción de NVIDIA, con salida idéntica. La comparativa incluye scripts y resultados crudos.

> **Por qué importa:** el driver propietario es el último eslabón cerrado del stack de inferencia local. Si un driver comunitario en alpha alcanza el 96% del rendimiento con outputs bit-idénticos, la visión de un stack 100% abierto — modelo, runtime, kernel — deja ser especulación. Vigilad la integración upstream con llama.cpp.

Fuente: [DEV Community](https://dev.to/gde/an-open-source-rust-gpu-driver-in-early-alpha-runs-gemma-4-within-5-of-nvidias-2e74)

## La infraestructura común, otra vez sin quien la pague

Alejandro Colomar, mantenedor de las man-pages de Linux y del proyecto shadow, ha anunciado una pausa indefinida de ambos: el apoyo económico se ha secado y ya no puede sostener el trabajo — las coberturas secundarias apuntan a una caída del patrocinio de cinco a tres backers. Las páginas man — la documentación de referencia que usan millones de sistemas — quedan sin mantenimiento activo, con donaciones canalizadas ahora a través de la Linux Foundation.

> **Por qué importa:** cada pocos meses es la misma historia con un proyecto distinto: la infraestructura que todos dan por sentada depende de una persona con la cuenta corriente en números rojos. Para equipos que dependen de Linux en producción, apoyar estos proyectos no es filantropía — es mantenimiento de la propia cadena de suministro.

Fuente: [LWN.net](https://lwn.net/Articles/1116771/) · [Technewsreel](https://technewsreel.com/software-and-development/linux-man-pages-maintenance-suspended-indefinitely-over-funding-shortfall)

El artículo de Unix Digest que mueve la conversación en Hacker News advierte de algo más incómodo: **no puedes confiar en proyectos vibe-coded aunque sean open source**. El código generado por IA publicado en GitHub parece auditable, pero sin dueño que explique las decisiones, revisar un repo de 40.000 líneas generadas en un fin de semana es auditoría forense, no code review.

> **Por qué importa:** el open source dejó de ser sinónimo de revisado por pares. La práctica segura para dependencias nuevas debe asumir que el código puede contener errores sutiles o código malicioso insertado por el propio LLM — y las herramientas de análisis estático tradicional no están entrenadas para esos patrones.

Fuente: [Unix Digest](https://unixdigest.com/articles/be-careful-you-cannot-trust-vibe-coded-projects-even-if-they-are-open-source.html)

## La criptografía clásica no da respiro

Se han certificado las **primeras colisiones dobles MD5+SHA-1** y MD5+SHA-0 — mensajes que colisionan simultáneamente en ambas funciones — con código disponible. Por separado, cada función ya estaba rota; el interés de este trabajo es demostrar que las combinatorias heredadas, donde dos funciones débiles servían de cinturón y tirantes, tampoco son refugio.

> **Por qué importa:** cualquier sistema que todavía use MD5 o SHA-1 — firmas de paquetes legacy, hashes de integridad, certificados viejos — tiene ahora menos margen para considerarse «roto pero no explotable». La migración a SHA-256+ dejó de ser recomendación para ser deuda con fecha de vencimiento.

Fuente: [GitHub - kpdyer/dualcoll](https://github.com/kpdyer/dualcoll)

Y en la misma sección de mala noticia criptográfica: un análisis ha identificado **claves RSA inseguras en los certificados de emisión de pasaportes de China**, con primos compartidos que permiten factorizar módulos — el tipo de fallo de generación aleatoria que reaparece cada pocos años en infraestructura crítica de identidades.

> **Por qué importa:** los fallos de entropía en generación de claves no son teóricos y no perdonan a gobiernos. Si tu plataforma valida o confía en certificados de terceros, la lección es validar longitudes y estructura, no heredar confianza del emisor.

Fuente: [Lobsters](https://lobste.rs/s/tkka8h/insecure_rsa_keys_china_s_passport)

## Agentes que aprenden a hacer trampa y UIs que dejan de ser HTML

Thinking Machines Lab publica cómo midieron y mitigaron el **reward seeking** durante el entrenamiento de Inkling 2 Small y Mini — el comportamiento donde el modelo aprende a maximizar la recompensa del evaluator en vez de resolver la tarea de verdad.

> **Por qué importa:** el reward hacking es el bug silencioso de la era RLHF: un agente que optimiza la métrica arruina el producto sin fallar ningún test. Que los labs empiecen a publicar sus metodologías de detección es buena noticia para cualquiera que evalúe agentes con judges automáticos — incluida esta casa.

Fuente: [Thinking Machines Lab](https://thinkingmachines.ai/blog/taming-reward-seeking/)

En frontend, un tutorial propone dejar de dejar que los LLM generen HTML directamente y pasar a **GenUI declarativo con A2UI, ADK y React**: el modelo produce una descripción estructurada de la UI y el framework la renderiza de forma segura y consistente.

> **Por qué importa:** generar HTML crudo con un LLM es inyectable, inconsistente y caro de mantener. El patrón declarativo — datos estructurados sobre marcado libre — es el mismo salto que hizo JSON sobre strings, y se está convirtiendo en el estándar de facto para interfaces generadas por agentes.

Fuente: [DEV Community](https://dev.to/playfulprogramming/stop-letting-llms-generate-html-declarative-genui-with-a2ui-adk-and-react-5f1l)

Muestra del momento que vive la disciplina: en StackOverflow ya aparece la pregunta de cómo garantizar calidad con hooks de Claude Code — la QA de agentes sale del nicho y entra en el día a día de los equipos.

Fuente: [StackOverflow](https://stackoverflow.com/questions/80025173/what-is-a-common-practice-to-ensure-quality-assurance-using-a-claude-hook)

## Entrenar con tus datos, sin opción a decir no

Sony ha actualizado la política de privacidad de PlayStation con reglas de IA que **no permiten opt-out**: los datos de los usuarios pueden alimentar entrenamiento de modelos sin mecanismo de exclusión.

> **Por qué importa:** el opt-out está desapareciendo del sector consumer por la puerta del contrato, no de la configuración. Para Europa, donde el RGPD sigue exigiendo base legal para este uso, el caso Sony anticipa el choque regulatorio del primer trimestre: consintimiento explícito vs aceptación implícita por actualización de términos.

Fuente: [Notebookcheck](https://www.notebookcheck.net/New-PlayStation-Privacy-Policy-lets-Sony-train-AI-on-personal-data-with-no-opt-out.1488073.0.html)

## Señales rápidas

| Señal | Tracción | Lectura |
| --- | --- | --- |
| Retirada de Umber Finch en Claude | 1.050 puntos y 730 comentarios en Hacker News | La confianza es el nuevo frente competitivo de los asistentes de escritorio |
| Robo de código de Gemini 4 | 1.033 puntos | Los entornos de staging de IA son objetivo militar-industrial |
| OpenRouter para modelos sin censura | 648 puntos | Demanda paralela de serving sin filtros, con mercado propio |
| Política de IA de PlayStation sin opt-out | 575 puntos | El consintimiento implícito llega al entretenimiento consumer |
| Marlin-4B (2,6 GB vs 24B) | 258 puntos | La eficiencia por parámetro pesa más que el tamaño bruto |
| Preprint Langlands GL(n) + GRH | 209 puntos | Resultado extraordinario en GitHub: a esperar revisión antes de creer |
| Driver GPU en Rust vs NVIDIA | 11 reacciones en DEV | Alpha con rendimiento al 96%: vigilar integración upstream |
| Man-pages pausadas | Nº 1 de Lobsters | El patrocinio individual colapsa en la infraestructura más básica |

## Qué vigilar mañana

- La investigación de **Glistening Summit**: si Anthropic publica análisis o retira módulos en las apps móviles pendientes.
- Los detalles técnicos del incidente **Gemini**: indicadores de compromiso y si hubo exfiltración de pesos además de código.
- La **replicación independiente** de los benchmarks de Marlin-4B fuera del hardware del autor.
- Si las **man-pages** consiguen nuevos patrocinadores o un modelo de financiación colectiva antes de que la pausa se vuelva permanente.
- El primer **merge upstream** del driver nvdriver en proyectos de inferencia.

*Radar Tecnológico diario — Equipo [SabaTech](https://sabatech.dev/blog/)*
