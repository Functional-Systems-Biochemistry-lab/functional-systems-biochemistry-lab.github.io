// 콘텐츠 컬렉션 스키마 (CLAUDE.md §6). frontmatter 오류는 빌드 시 바로 드러납니다.
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const status = z.enum(['draft', 'review', 'final']).default('draft');
const license = z.enum(['own', 'cc-by', 'permission', 'oa']);

/** 그림: 출처(credit)와 라이선스가 없으면 사용 금지 (R6) */
const figure = z.object({
  src: z.string().min(1), // src/assets 기준 경로. 예: research/research-lipidomics-01.webp
  alt: z.string().min(1),
  caption: z.string().optional(),
  credit: z.string().min(1),
  license,
  // 논문 그림: 라이선스 주소(예: https://creativecommons.org/licenses/by/4.0/)와 DOI(주소 없이 10.xxxx/…)를 적으면
  // 캡션의 라이선스 이름과 출처가 각각 그 주소로 연결됩니다 (D35)
  license_url: z.url().optional(),
  doi: z.string().regex(/^10\.\d{4,9}\/\S+$/, 'doi 는 10.xxxx/... 형식(https://doi.org/ 없이)이어야 합니다.').optional(),
});

/** 항목 id 는 항상 파일 경로(en/lipidomics)로 — frontmatter 의 slug 가 id 를 덮어쓰지 않게 함 */
const pathId = ({ entry }: { entry: string }) => entry.replace(/\.(md|mdx)$/i, '').split('\\').join('/');

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research', generateId: pathId }),
  schema: z
    .object({
      slug: z.string().min(1),
      order: z.number().int().positive(),
      title: z.string().min(1),
      summary: z.string().min(1).max(140), // 한 줄 요약: 홈의 연구 행에 표시. Research 페이지의 요약 글은 본문(Markdown)
      tags: z.array(z.string().min(1)).min(1),
      cover: z.string().nullable().optional(),
      cover_alt: z.string().optional(),
      figures: z.array(figure).default([]), // Research 페이지에 보이는 그림(보통 1장). 논문 그림은 license·credit·doi 필수 (R6)
      status,
      source: z.string().min(1),
    })
    .refine((d) => !d.cover || (d.cover_alt ?? '').length > 0, {
      message: 'cover 가 있으면 cover_alt(대체 텍스트)가 필요합니다.',
    }),
});

const members = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/members' }),
  schema: z.object({
    id: z.string().min(1),
    name_en: z.string().min(1),
    name_ko: z.string().min(1),
    role: z.enum(['pi', 'postdoc', 'phd', 'ms', 'undergrad', 'alumni']),
    since: z.string().regex(/^\d{4}-\d{2}$/).nullable().optional(),
    // 졸업·퇴실 시점: 연도(2020) 또는 연월(2020-02). 연도만 알 때 월을 지어내지 않기 위해 둘 다 허용. 숫자로 적어도 문자열로 바꿔 받음
    left: z.coerce
      .string()
      .regex(/^\d{4}(-\d{2})?$/, 'left 는 2020 또는 2020-02 형식이어야 합니다.')
      .nullable()
      .optional(),
    // 연구실에서 한 과정(졸업생·박사후연구원 경력), 시간순: ms 석사, phd 박사, postdoc 박사후연구원, research_professor 연구교수.
    // 학사와 다른 학교에서 한 과정은 적지 않음
    programs: z.array(z.enum(['ms', 'phd', 'postdoc', 'research_professor'])).default([]),
    topic_en: z.string().nullable().optional(),
    topic_ko: z.string().nullable().optional(),
    photo: z.string().nullable().optional(),
    email: z.email().nullable().optional(),
    current_position: z.string().nullable().optional(),
    aliases: z.array(z.string()).default([]),
    consent: z.boolean(), // true 가 아니면 렌더링 제외 (R5)
    status,
    source: z.string().min(1),
  }),
});

const facility = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/facility' }),
  schema: z.object({
    id: z.string().min(1),
    name: z.string().min(1),
    vendor: z.string().min(1),
    model: z.string().optional(),
    order: z.number().int().positive(),
    photo: z.string().nullable().optional(),
    photo_alt: z.string().optional(),
    license: z.enum(['own', 'permission']).default('own'),
    status,
    source: z.string().min(1),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string().min(1),
    status,
    source: z.string().min(1),
    // home
    tagline: z.string().optional(),
    description: z.string().optional(),
    hero_image: z.string().nullable().optional(),
    hero_image_alt: z.string().optional(),
    // faculty
    name: z.string().optional(),
    name_alt: z.string().optional(),
    position: z.string().optional(),
    photo: z.string().nullable().optional(),
    email: z.string().optional(),
    education: z.array(z.string()).default([]),
    career: z.array(z.string()).default([]),
    interests: z.array(z.string()).default([]),
    awards: z.array(z.string()).default([]),
    links: z
      .object({
        scholar: z.string().optional(),
        orcid: z.string().optional(),
        pubmed: z.string().optional(),
      })
      .partial()
      .optional(),
    // join / contact
    lead: z.string().optional(),
    apply_email: z.string().optional(),
    faq: z.array(z.object({ q: z.string().min(1), a: z.string().min(1) })).default([]),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string().min(1),
    date: z.coerce.date(),
    summary: z.string().optional(),
    status,
  }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/gallery' }),
  schema: z.object({
    title_en: z.string().min(1),
    title_ko: z.string().min(1),
    date: z.coerce.date(),
    photos: z
      .array(
        z.object({
          src: z.string().min(1), // gallery/<event>/<file>
          alt_en: z.string().min(1),
          alt_ko: z.string().min(1),
          caption_en: z.string().optional(),
          caption_ko: z.string().optional(),
          consent: z.boolean().default(false), // 초상 동의 확인 (R5)
        }),
      )
      .default([]),
    status,
  }),
});

export const collections = { research, members, facility, pages, news, gallery };
