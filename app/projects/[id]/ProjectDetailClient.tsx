'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';
import { AREAS, type AreaId } from '@/data/research-graph';
import type {
  Project,
  ProjectFigure,
  ProjectSection,
  ProjectTable,
} from '@/data/projects';

const AREA_BY_ID = Object.fromEntries(AREAS.map((a) => [a.id, a])) as Record<
  AreaId,
  (typeof AREAS)[number]
>;

function VenueTable({ table }: { table: ProjectTable }) {
  return (
    <>
    {/* Outside the scroller, so a narrow screen wraps it instead of cutting
        it off with the last column. */}
    <p className="rn-figcap rn-tabcap">
      <b>{table.label}</b> {table.caption}
    </p>
    {/* Focusable so a keyboard can scroll it where the columns do not fit. */}
    <div
      className="rn-table-wrap"
      tabIndex={0}
      role="region"
      aria-label={table.caption}
    >
      <table className="rn-table">
        <thead>
          <tr>
            {table.columns.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        {table.groups.map((g) => (
          <tbody key={g.name}>
            {g.rows.map((r, i) => (
              <tr key={r.name}>
                {i === 0 && (
                  <th scope="rowgroup" rowSpan={g.rows.length}>
                    {g.name}
                  </th>
                )}
                <th scope="row">
                  {r.url ? (
                    <a href={r.url} target="_blank" rel="noopener noreferrer">
                      {r.name}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    r.name
                  )}
                </th>
                {r.cells.map((c, j) => (
                  <td key={j}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
    </>
  );
}

/**
 * A silent loop. It starts from script so that readers who ask for reduced
 * motion get the poster and the controls instead.
 */
function Clip({ figure }: { figure: ProjectFigure }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    video.muted = true;
    video.play().catch(() => {});
  }, []);
  return (
    <video
      ref={ref}
      src={figure.src}
      poster={figure.poster}
      width={figure.width}
      height={figure.height}
      aria-label={figure.alt}
      muted
      loop
      playsInline
      controls
      preload="metadata"
    />
  );
}

function Figure({ figure }: { figure: ProjectFigure }) {
  return (
    <figure className="rn-hero-fig is-figure">
      {figure.src.endsWith('.mp4') ? (
        <Clip figure={figure} />
      ) : (
        <Zoom>
          <img
            src={figure.src}
            alt={figure.alt}
            width={figure.width}
            height={figure.height}
            loading="lazy"
            decoding="async"
          />
        </Zoom>
      )}
      <figcaption>
        <b>{figure.label}</b> {figure.caption}
      </figcaption>
    </figure>
  );
}

function Section({ section }: { section: ProjectSection }) {
  const { figure } = section;
  return (
    <section>
      <h2>{section.heading}</h2>
      {section.paragraphs?.map((p) => (
        <p key={p} className="rn-prose">
          {p}
        </p>
      ))}
      {section.points && (
        <ul className="rn-points">
          {section.points.map((pt) => (
            <li key={pt.text}>
              {pt.lead && <b>{pt.lead} </b>}
              {pt.text}
            </li>
          ))}
        </ul>
      )}
      {section.closing?.map((p) => (
        <p key={p} className="rn-prose">
          {p}
        </p>
      ))}
      {section.table && <VenueTable table={section.table} />}
      {figure && <Figure figure={figure} />}
    </section>
  );
}

export default function ProjectDetailClient({ project }: { project: Project }) {
  return (
    <div className="max-w-6xl mx-auto px-6">
      {/* A Link, not router.back(). Arriving from the hero graph or from a
          search result, "Back to projects" used to send people to the home
          page or off the site entirely. */}
      <Link href="/projects" className="rn-back">
        &larr; Back to projects
      </Link>

      <article className="rn-detail">
        <h1>{project.title}</h1>

        <div className="rn-detail-meta">
          <span>{project.year}</span>
          <span>{project.status}</span>
          {project.areas.map((a) => (
            <span key={a} className="rn-tag" data-area={a}>
              {AREA_BY_ID[a].label}
            </span>
          ))}
        </div>

        <p className="rn-detail-lede">{project.summary}</p>

        {project.image && (
          <div className={`rn-hero-fig${project.figure ? ' is-figure' : ''}`}>
            <Zoom>
              {/* Decorative unless the figure says otherwise: the h1 directly
                  above already names the work. */}
              <img
                src={project.image}
                alt={project.figure?.alt ?? ''}
                width={project.figure?.width ?? 1800}
                height={project.figure?.height ?? 1013}
                decoding="async"
              />
            </Zoom>
            {project.figure?.caption && (
              <p className="rn-figcap">
                <b>{project.figure.label}</b> {project.figure.caption}
              </p>
            )}
          </div>
        )}

        {project.sections.map((s) => (
          <Section key={s.heading} section={s} />
        ))}

        {project.images && project.images.length > 0 && (
          <>
            <h2>More figures</h2>
            {project.images.map((f) => (
              <Figure key={f.src} figure={f} />
            ))}
          </>
        )}

        <dl className="rn-facts">
          {project.technologies && (
            <div className="rn-fact">
              <dt>Built with</dt>
              <dd>{project.technologies.join(', ')}</dd>
            </div>
          )}

          {project.outcomes && (
            <div className="rn-fact">
              <dt>Outcome</dt>
              <dd>
                <ul>
                  {project.outcomes.map((outcome) => (
                    <li key={outcome}>{outcome}</li>
                  ))}
                </ul>
              </dd>
            </div>
          )}

          {project.context && (
            <div className="rn-fact">
              <dt>Where</dt>
              <dd>{project.context}</dd>
            </div>
          )}

          {project.links && (
            <div className="rn-fact">
              <dt>Links</dt>
              <dd>
                <ul>
                  {project.links.map((link) => (
                    <li key={link.url}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
        </dl>
      </article>
    </div>
  );
}
