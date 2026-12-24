import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { WORKS, type Author, type Work } from '@/data/research-graph';

export const metadata: Metadata = {
  title: 'Publications — Kayoon Kim',
  description:
    'Peer-reviewed articles, conference and workshop papers, and manuscripts in preparation by Kayoon Kim.',
};

/**
 * Grouped by record type, newest first inside each group.
 *
 * The old page was flat reverse-chronological, which put four items dated 2026
 * — a projected year for unpublished work — above the one peer-reviewed
 * article. A committee skimming for thirty seconds never reached the evidence.
 * Grouping is also the more honest arrangement, not the less: each group names
 * exactly what its rows are, and `status` carries the rest per row.
 */
const GROUPS: { id: string; heading: string; types: Work['type'][] }[] = [
  { id: 'journal', heading: 'Journal articles', types: ['Journal article'] },
  { id: 'venue', heading: 'Conference & workshop', types: ['Adjunct', 'Poster'] },
  {
    id: 'preprint',
    heading: 'Manuscripts & work in progress',
    types: ['Manuscript', 'Work in progress'],
  },
];

const PUBLICATIONS = WORKS.filter((w) => w.type !== 'Project');

const byYear = (a: Work, b: Work) => b.year - a.year;

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

/**
 * The byline. Kayoon renders at full ink so "first or co-first on four of six"
 * is legible at a glance instead of requiring word-by-word parsing.
 *
 * The note sits immediately after the names it annotates, not as a detached
 * legend — the old page rendered "*Equal Contribution" two lines below the
 * asterisks, styled identically to "Under review", which is a status and not
 * a footnote. Mirrors the row byline on the home page.
 */
function Byline({ authors }: { authors: Author[] }) {
  /* One note carrying every mark the byline used, so a paper with both
     shared first authorship and shared supervision gets one footnote line
     instead of two stacked ones. */
  const notes = [
    authors.some((a) => a.equal) ? '*co-first authors' : null,
    authors.some((a) => a.advisor) ? '\u2020joint senior authors' : null,
  ].filter(Boolean);
  return (
    <span className="rn-au">
      {authors.map((a, i) => (
        <span key={a.name} className={a.self ? 'rn-self' : undefined}>
          {i ? ', ' : ''}
          {a.name}
          {a.equal ? '*' : ''}
          {a.advisor ? '\u2020' : ''}
        </span>
      ))}
      {notes.length ? (
        <span className="rn-eq"> {notes.join(' \u00b7 ')}</span>
      ) : null}
    </span>
  );
}

/**
 * One citation. The title is a link only when there is somewhere to go — five
 * of six have no public record yet, and the old page painted `cursor-pointer`
 * on all six plus their type labels, twelve false affordances against two real
 * links. A row that cannot be opened now says so by staying plain text.
 */
/**
 * Type, then where, then how far along, then when. A status that already names
 * the type replaces it, so "Manuscript" never prints next to "Manuscript in
 * preparation" — the restatement the old page shipped. Built as a list so the
 * " · " separators fall out of the join instead of being hand-placed on each
 * optional field, which is where the leading-separator bugs come from.
 */
/* A poster is presented on the day, not published on it. */
const spoken = (w: Work) => w.type === 'Poster';

function metaParts(w: Work) {
  const t = w.type.toLowerCase();
  const restatesType =
    (!!w.status && w.status.toLowerCase().includes(t)) ||
    (!!w.venue && w.venue.toLowerCase().includes(t));
  return [
    restatesType ? null : { text: w.type, className: undefined },
    w.venue ? { text: w.venue, className: 'rn-ve' } : null,
    w.status ? { text: w.status, className: 'rn-st' } : null,
    w.published
      ? {
          text: `${spoken(w) ? 'Presented' : 'Published'} ${formatDate(w.published)}`,
          className: undefined,
        }
      : null,
  ].filter(Boolean) as { text: string; className?: string }[];
}

function PublicationRow({ w }: { w: Work }) {
  const meta = metaParts(w);
  /* A DOI is the version of record, so it wins over a preprint, which in turn
     wins over a hosted copy. The last case is a file rather than a record, so
     it is named for what it is instead of printing a long opaque URL. */
  const link = w.doi
    ? { url: `https://doi.org/${w.doi}`, text: `doi.org/${w.doi}` }
    : w.arxiv
      ? { url: `https://arxiv.org/abs/${w.arxiv}`, text: `arxiv.org/abs/${w.arxiv}` }
      : w.href?.startsWith('http')
        ? { url: w.href, text: w.hrefLabel ?? 'Proceedings (PDF)' }
        : null;

  return (
    <li id={w.id} className="rn-pub">
      <span className="rn-yr">{w.year}</span>

      <span className="rn-pub-body">
        {link ? (
          <a
            className="rn-ti"
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {w.title}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <span className="rn-ti">{w.title}</span>
        )}

        {w.authors ? <Byline authors={w.authors} /> : null}

        <span className="rn-ty">
          {meta.map((part, i) => (
            <span key={part.text} className={part.className}>
              {i ? ' · ' : ''}
              {part.text}
            </span>
          ))}
        </span>

        {link ? (
          <a
            className="rn-doi"
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.text}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : null}
      </span>
    </li>
  );
}

export default function PublicationsPage() {
  const groups = GROUPS.map((g) => ({
    ...g,
    items: PUBLICATIONS.filter((w) => g.types.includes(w.type)).sort(byYear),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="min-h-screen">
      <Header />

      <main id="main" className="rn-page">
        <section className="max-w-6xl mx-auto px-6 rn-pubs" aria-labelledby="rn-pub-h">
          <div className="rn-page-head">
            <h1 id="rn-pub-h">Publications</h1>
            {/* "publications", matching the home page list — the same six
                records were called "works" here and "publications" there. */}
            <p className="rn-showing">
              {PUBLICATIONS.length} publications, grouped by type
            </p>
          </div>

          {groups.map((g) => (
            <section key={g.id} className="rn-pub-group" aria-labelledby={`h-${g.id}`}>
              {/* No per-group count: a bare "1" beside the heading announces
                  as an unlabelled number, and with one to three rows the
                  figure is already on screen. */}
              <div className="rn-pub-group-head">
                <h2 id={`h-${g.id}`}>{g.heading}</h2>
              </div>
              <ol className="rn-pub-list">
                {g.items.map((w) => (
                  <PublicationRow key={w.id} w={w} />
                ))}
              </ol>
            </section>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}
