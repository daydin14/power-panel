import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { marked } from 'marked';
import { Disclaimer } from '../components/Logo';
import { ARTICLES, articleById } from '../content/articles';
import { calculatorById } from '../content/calculators';
import { termById } from '../content/glossary';
import { useAppStore } from '../stores/appStore';

export function OhmbookList() {
  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-3xl font-black">Ω Ohmbook</h1>
        <p className="text-base-content/70 mt-1">
          Theories &amp; fundamentals in plain English — the “why” behind the work.
        </p>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        {ARTICLES.map((a) => (
          <Link
            key={a.id}
            to={`/ohmbook/${a.id}`}
            className="card bg-base-200 border-base-300 hover:border-primary/60 border transition-colors"
          >
            <div className="card-body p-5">
              <h2 className="card-title text-base leading-snug">{a.title}</h2>
              <p className="text-base-content/70 text-sm">{a.summary}</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                <span className="badge badge-primary badge-sm capitalize">{a.difficulty}</span>
                {a.tags.map((t) => (
                  <span key={t} className="badge badge-ghost badge-sm">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function ArticlePage() {
  const { id } = useParams();
  const article = id ? articleById(id) : undefined;
  const addRecent = useAppStore((s) => s.addRecent);

  useEffect(() => {
    if (article) {
      addRecent({
        kind: 'article',
        id: article.id,
        title: article.title,
        path: `/ohmbook/${article.id}`,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [article?.id]);

  const html = useMemo(
    () => (article ? (marked.parse(article.body) as string) : ''),
    [article],
  );

  if (!article) {
    return (
      <div className="space-y-3">
        <h1 className="text-2xl font-bold">Article not found</h1>
        <Link to="/ohmbook" className="btn btn-primary btn-sm">
          ← Back to Ohmbook
        </Link>
      </div>
    );
  }

  const others = ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <article className="mx-auto max-w-3xl space-y-5">
      <Link to="/ohmbook" className="btn btn-ghost btn-sm -ml-2">
        ← Ohmbook
      </Link>
      <header className="space-y-2">
        <h1 className="text-3xl font-black tracking-tight">{article.title}</h1>
        <p className="text-base-content/70 text-lg">{article.summary}</p>
        <div className="flex flex-wrap items-center gap-1.5 text-sm">
          <span className="badge badge-primary capitalize">{article.difficulty}</span>
          {article.necEdition && (
            <span className="badge badge-outline">NEC {article.necEdition} references</span>
          )}
          <span className="text-base-content/50">Reviewed {article.lastReviewed}</span>
        </div>
      </header>

      {/* Article bodies are our own reviewed content, rendered from markdown. */}
      <div className="article-body" dangerouslySetInnerHTML={{ __html: html }} />

      {(article.relatedCalculators?.length || article.relatedTerms?.length) && (
        <section className="bg-base-200 rounded-2xl p-5">
          <h2 className="mb-3 font-bold">Keep going</h2>
          <div className="flex flex-wrap gap-2">
            {article.relatedCalculators?.map((cid) => {
              const calc = calculatorById(cid);
              return calc ? (
                <Link key={cid} to={`/load-calc/${cid}`} className="btn btn-primary btn-sm rounded-full">
                  🧮 {calc.title}
                </Link>
              ) : null;
            })}
            {article.relatedTerms?.map((tid) => {
              const term = termById(tid);
              return term ? (
                <Link key={tid} to={`/spark-notes/${tid}`} className="btn btn-outline btn-sm rounded-full">
                  ✦ {term.term}
                </Link>
              ) : null;
            })}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-2 font-bold">More from Ohmbook</h2>
        <ul className="space-y-1">
          {others.map((a) => (
            <li key={a.id}>
              <Link to={`/ohmbook/${a.id}`} className="link link-hover">
                {a.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Disclaimer compact />
    </article>
  );
}
