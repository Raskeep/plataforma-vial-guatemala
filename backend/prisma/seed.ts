import { LegalScope, Prisma, PrismaClient, UserRole } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { LEY_ARTICLES } from './seed-articles-ley.js';
import { REGLAMENTO_ARTICLES } from './seed-articles-reglamento.js';
import { MODULE_1_EXERCISES } from './exercises/module1-docs.js';
import { MODULE_2_EXERCISES } from './exercises/module2-signals.js';
import { MODULE_3_EXERCISES } from './exercises/module3-speed.js';
import { MODULE_4_EXERCISES } from './exercises/module4-moto-heavy.js';
import { MODULE_5_EXERCISES } from './exercises/module5-fines.js';
import { MODULE_6_EXERCISES } from './exercises/module6-alcohol-accidents.js';

const EXERCISES = [
  ...MODULE_1_EXERCISES,
  ...MODULE_2_EXERCISES,
  ...MODULE_3_EXERCISES,
  ...MODULE_4_EXERCISES,
  ...MODULE_5_EXERCISES,
  ...MODULE_6_EXERCISES,
];

const prisma = new PrismaClient();

const LEGAL_SOURCES = [
  {
    code: 'DEC-132-96',
    name: 'Ley de Tránsito (Decreto 132-96)',
    scope: LegalScope.NATIONAL,
    municipality: null,
  },
  {
    code: 'AG-273-98',
    name: 'Reglamento de Tránsito (Acuerdo Gubernativo 273-98)',
    scope: LegalScope.NATIONAL,
    municipality: null,
  },
  {
    code: 'MUN-GUA',
    name: 'Reglamento Municipal de Tránsito (EMETRA Guatemala)',
    scope: LegalScope.MUNICIPAL,
    municipality: 'Guatemala',
  },
] as const;

const LEARNING_MODULES = [
  {
    orderIndex: 1,
    slug: 'fundamentos-y-documentacion',
    title: 'Fundamentos y Documentación',
    description:
      'Tipos de licencia en Guatemala, requisitos legales y documentos obligatorios que debes portar siempre al conducir.',
    iconName: 'FileText',
    targetLicenses: ['A', 'B', 'C', 'M', 'E'],
  },
  {
    orderIndex: 2,
    slug: 'senalizacion-y-prioridad',
    title: 'Señalización y Prioridad de Paso',
    description:
      'Jerarquía de señales de tránsito, semáforos, rotondas, pasos peatonales y preferencia para vehículos de emergencia.',
    iconName: 'TrafficCone',
    targetLicenses: ['A', 'B', 'C', 'M', 'E'],
  },
  {
    orderIndex: 3,
    slug: 'limites-velocidad-maniobras',
    title: 'Límites de Velocidad y Maniobras',
    description:
      'Velocidades máximas en zonas urbanas, escolares y carreteras, reglas de adelantamiento, virajes y estacionamiento.',
    iconName: 'Gauge',
    targetLicenses: ['A', 'B', 'C', 'M', 'E'],
  },
  {
    orderIndex: 4,
    slug: 'motocicletas-transporte-pesado',
    title: 'Motocicletas y Transporte Pesado',
    description:
      'Normativa específica para uso de casco y chaleco reflectivo en motocicletas, así como regulación de carga y transporte.',
    iconName: 'Bike',
    targetLicenses: ['A', 'B', 'M'],
  },
  {
    orderIndex: 5,
    slug: 'infracciones-multas-retenciones',
    title: 'Infracciones, Multas y Retenciones',
    description:
      'Escala oficial de multas en quetzales (Q100 a Q500+), retención de documentos, consignación y uso de cepos municipales.',
    iconName: 'Receipt',
    targetLicenses: ['A', 'B', 'C', 'M', 'E'],
  },
  {
    orderIndex: 6,
    slug: 'alcohol-accidentes-responsabilidad',
    title: 'Alcohol, Accidentes y Responsabilidad Civil',
    description:
      'Sanciones severas por alcoholemia, protocolo obligatorio en hechos de tránsito y responsabilidad civil ante terceros.',
    iconName: 'ShieldAlert',
    targetLicenses: ['A', 'B', 'C', 'M', 'E'],
  },
];

const ALL_ARTICLES = [...LEY_ARTICLES, ...REGLAMENTO_ARTICLES];

async function main(): Promise<void> {
  console.log('Iniciando seed normativo de Plataforma Vial Guatemala...');

  const sourceMap = new Map<string, string>();
  for (const src of LEGAL_SOURCES) {
    const saved = await prisma.legalSource.upsert({
      where: { code: src.code },
      update: {
        name: src.name,
        scope: src.scope,
        municipality: src.municipality,
        isActive: true,
      },
      create: {
        code: src.code,
        name: src.name,
        scope: src.scope,
        municipality: src.municipality,
        isActive: true,
      },
    });
    sourceMap.set(saved.code, saved.id);
  }

  const moduleMap = new Map<string, string>();
  for (const mod of LEARNING_MODULES) {
    const saved = await prisma.learningModule.upsert({
      where: { slug: mod.slug },
      update: {
        orderIndex: mod.orderIndex,
        title: mod.title,
        description: mod.description,
        iconName: mod.iconName,
        targetLicenses: mod.targetLicenses,
      },
      create: {
        orderIndex: mod.orderIndex,
        slug: mod.slug,
        title: mod.title,
        description: mod.description,
        iconName: mod.iconName,
        targetLicenses: mod.targetLicenses,
      },
    });
    moduleMap.set(saved.slug, saved.id);
  }

  const articleMap = new Map<string, string>();
  for (const art of ALL_ARTICLES) {
    const sourceId = sourceMap.get(art.sourceCode);
    if (!sourceId) {
      throw new Error(`Fuente legal no encontrada: ${art.sourceCode}`);
    }

    const savedArticle = await prisma.article.upsert({
      where: {
        sourceId_articleNumber: {
          sourceId,
          articleNumber: art.articleNumber,
        },
      },
      update: {
        title: art.title,
        fullText: art.fullText,
        plainSummary: art.plainSummary,
        fineAmountGtq: art.fineAmountGtq,
        applicableLicenses: art.applicableLicenses,
        keywords: art.keywords,
        isExamRelevant: art.isExamRelevant,
      },
      create: {
        sourceId,
        articleNumber: art.articleNumber,
        title: art.title,
        fullText: art.fullText,
        plainSummary: art.plainSummary,
        fineAmountGtq: art.fineAmountGtq,
        applicableLicenses: art.applicableLicenses,
        keywords: art.keywords,
        isExamRelevant: art.isExamRelevant,
      },
    });

    articleMap.set(`${art.sourceCode}:${art.articleNumber}`, savedArticle.id);

    for (const slug of art.moduleSlugs) {
      const moduleId = moduleMap.get(slug);
      if (!moduleId) {
        throw new Error(`Módulo no encontrado: ${slug}`);
      }

      await prisma.moduleArticle.upsert({
        where: {
          moduleId_articleId: {
            moduleId,
            articleId: savedArticle.id,
          },
        },
        update: {},
        create: {
          moduleId,
          articleId: savedArticle.id,
        },
      });
    }
  }

  for (const ex of EXERCISES) {
    const moduleId = moduleMap.get(ex.moduleSlug);
    const articleId = articleMap.get(`${ex.articleSourceCode}:${ex.articleNumber}`);

    if (!moduleId || !articleId) {
      throw new Error(`Referencia inválida en ejercicio ${ex.slug}`);
    }

    await prisma.exercise.upsert({
      where: { slug: ex.slug },
      update: {
        moduleId,
        articleId,
        type: ex.type,
        questionText: ex.questionText,
        options: ex.options,
        correctOptionId: ex.correctOptionId,
        explanation: ex.explanation,
        applicableLicenses: ex.applicableLicenses,
        difficulty: ex.difficulty,
        imageUrl: ex.imageUrl ?? null,
        questionVariants: ex.questionVariants ?? Prisma.DbNull,
        distractorPool: ex.distractorPool ?? Prisma.DbNull,
      },
      create: {
        slug: ex.slug,
        moduleId,
        articleId,
        type: ex.type,
        questionText: ex.questionText,
        options: ex.options,
        correctOptionId: ex.correctOptionId,
        explanation: ex.explanation,
        applicableLicenses: ex.applicableLicenses,
        difficulty: ex.difficulty,
        imageUrl: ex.imageUrl ?? null,
        questionVariants: ex.questionVariants ?? Prisma.DbNull,
        distractorPool: ex.distractorPool ?? Prisma.DbNull,
      },
    });
  }

  const cecoveTenant = await prisma.tenant.upsert({
    where: { code: 'CECOVE-GUA-01' },
    update: {
      name: 'CECOVE Metropolitano Guatemala',
      isActive: true,
    },
    create: {
      name: 'CECOVE Metropolitano Guatemala',
      code: 'CECOVE-GUA-01',
      isActive: true,
    },
  });

  const examinerPasswordHash = await bcrypt.hash('Evaluador2026!', 10);
  await prisma.user.upsert({
    where: { email: 'evaluador@cecove.gt' },
    update: {
      fullName: 'Evaluador CECOVE Metropolitano',
      role: UserRole.EXAMINER,
      tenantId: cecoveTenant.id,
      isActive: true,
    },
    create: {
      email: 'evaluador@cecove.gt',
      passwordHash: examinerPasswordHash,
      fullName: 'Evaluador CECOVE Metropolitano',
      role: UserRole.EXAMINER,
      tenantId: cecoveTenant.id,
      isActive: true,
      profile: {
        create: {
          targetLicense: 'C',
          municipality: 'Guatemala',
        },
      },
    },
  });

  const adminPasswordHash = await bcrypt.hash('Admin2026!', 10);
  await prisma.user.upsert({
    where: { email: 'admin@cecove.gt' },
    update: {
      fullName: 'Administrador CECOVE Metropolitano',
      role: UserRole.CENTER_ADMIN,
      tenantId: cecoveTenant.id,
      isActive: true,
    },
    create: {
      email: 'admin@cecove.gt',
      passwordHash: adminPasswordHash,
      fullName: 'Administrador CECOVE Metropolitano',
      role: UserRole.CENTER_ADMIN,
      tenantId: cecoveTenant.id,
      isActive: true,
      profile: {
        create: {
          targetLicense: 'C',
          municipality: 'Guatemala',
        },
      },
    },
  });

  console.log(
    `Seed completado: ${LEGAL_SOURCES.length} fuentes, ${LEARNING_MODULES.length} módulos, ${ALL_ARTICLES.length} artículos (${LEY_ARTICLES.length} Ley 132-96, ${REGLAMENTO_ARTICLES.length} Reglamento/Municipal), ${EXERCISES.length} ejercicios y tenant CECOVE (${cecoveTenant.code}).`,
  );
}

main()
  .catch((err) => {
    console.error('Error ejecutando seed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
