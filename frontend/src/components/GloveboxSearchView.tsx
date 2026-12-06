import { useEffect, useState } from 'react';
import {
  BookText,
  ChevronDown,
  ChevronUp,
  Loader2,
  Search,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiFetch, ApiError } from '../lib/api';
import type { ArticleSearchResponse, LegalArticle, ScopeFilter } from '../types/legal';
import { speakSpanish, stopSpeaking } from '../lib/speech';

const QUICK_CHIPS = [
  { label: 'Casco', query: 'Casco' },
  { label: 'Multa Q500', query: 'Q500' },
  { label: 'Cepo', query: 'Cepo' },
  { label: 'Licencia', query: 'Licencia' },
  { label: 'Velocidad', query: 'Velocidad' },
  { label: 'Alcohol', query: 'Alcohol' },
];

const SCOPE_OPTIONS: { value: ScopeFilter; label: string }[] = [
  { value: 'ALL', label: 'Todos' },
  { value: 'NATIONAL', label: 'Normativa Nacional (Examen)' },
  { value: 'MUNICIPAL', label: 'Disposiciones Municipales' },
];

function getSourceBadge(code: string, municipality: string | null): string {
  if (code === 'DEC-132-96') return 'Ley 132-96';
  if (code === 'AG-273-98') return 'Reglamento 273-98';
  if (municipality) return `Municipal · ${municipality}`;
  return code;
}

function formatQuetzales(amount: number): string {
  return `Q${amount.toLocaleString('es-GT', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function GloveboxSearchView() {
  const { user } = useAuth();
  const audioEnabled = user?.profile?.audioEnabled ?? true;

  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [scope, setScope] = useState<ScopeFilter>('ALL');
  const [hasFineOnly, setHasFineOnly] = useState(false);

  const [articles, setArticles] = useState<LegalArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [speechStatus, setSpeechStatus] = useState<'loading' | 'playing' | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(query);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    const params = new URLSearchParams();
    if (debouncedQuery.trim()) params.set('q', debouncedQuery.trim());
    if (scope !== 'ALL') params.set('scope', scope);
    if (hasFineOnly) params.set('hasFine', 'true');

    apiFetch<ArticleSearchResponse>(`/api/articles/search?${params.toString()}`)
      .then((data) => {
        if (!active) return;
        setArticles(data.articles);
      })
      .catch((err: unknown) => {
        if (!active) return;
        if (err instanceof ApiError) {
          setError(err.message);
        } else {
          setError('No se pudo cargar la normativa en este momento.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [debouncedQuery, scope, hasFineOnly]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSpeak = (article: LegalArticle) => {
    if (speakingId === article.id) {
      stopSpeaking();
      setSpeakingId(null);
      setSpeechStatus(null);
      return;
    }

    const fineText = article.fineAmountGtq
      ? `Multa de ${article.fineAmountGtq} quetzales.`
      : '';
    const text = `Artículo ${article.articleNumber}. ${article.title}. ${article.plainSummary}. ${fineText}`;

    setSpeakingId(article.id);
    speakSpanish(text, {
      onLoading: () => setSpeechStatus('loading'),
      onStart: () => setSpeechStatus('playing'),
      onEnd: () => {
        setSpeakingId(null);
        setSpeechStatus(null);
      },
      onError: () => {
        setSpeakingId(null);
        setSpeechStatus(null);
      },
    });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
              Modo Guantera
            </span>
          </div>
          <h2 className="mt-1 text-xl font-bold text-slate-900">
            Buscador Rápido de Ley y Reglamento
          </h2>
          <p className="text-sm text-slate-500">
            Consulta artículos, multas en quetzales y disposiciones vigentes en segundos.
          </p>
        </div>

        {/* Barra de búsqueda */}
        <div className="relative mt-4">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca por artículo (ej. 184), palabra clave, multa o tema..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-10 pl-10 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Limpiar búsqueda"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Chips de acceso rápido */}
        <div className="mt-3 flex flex-wrap gap-2">
          {QUICK_CHIPS.map((chip) => {
            const active = query.trim().toLowerCase() === chip.query.toLowerCase();
            return (
              <button
                key={chip.label}
                type="button"
                onClick={() => setQuery(active ? '' : chip.query)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                  active
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {/* Filtros de alcance y solo con multa */}
        <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {SCOPE_OPTIONS.map((opt) => {
              const selected = scope === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setScope(opt.value)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    selected
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={hasFineOnly}
            onClick={() => setHasFineOnly((prev) => !prev)}
            className="inline-flex items-center gap-2 self-start text-xs font-semibold text-slate-700 sm:self-auto"
          >
            <span
              className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition ${
                hasFineOnly ? 'bg-emerald-600' : 'bg-slate-200'
              }`}
            >
              <span
                className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition ${
                  hasFineOnly ? 'translate-x-4.5' : 'translate-x-1'
                }`}
              />
            </span>
            Solo con multa
          </button>
        </div>
      </section>

      {/* Estado de resultados */}
      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-36 animate-pulse rounded-2xl border border-slate-200 bg-slate-50"
            />
          ))}
        </div>
      ) : articles.length === 0 ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <BookText className="mx-auto h-8 w-8 text-slate-400" />
          <h3 className="mt-3 text-base font-bold text-slate-900">
            Sin coincidencias encontradas
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Prueba con otro término (ej. &quot;casco&quot;, &quot;184&quot;, &quot;cepo&quot;) o limpia los filtros activos.
          </p>
        </section>
      ) : (
        <div className="space-y-4">
          <p className="text-xs font-medium text-slate-500">
            Mostrando {articles.length} {articles.length === 1 ? 'artículo' : 'artículos'}
          </p>

          {articles.map((article) => {
            const isExpanded = Boolean(expandedIds[article.id]);
            const isSpeaking = speakingId === article.id;

            return (
              <article
                key={article.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-slate-300"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700">
                      {getSourceBadge(article.source.code, article.source.municipality)}
                    </span>
                    <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
                      Art. {article.articleNumber}
                    </span>
                    {article.fineAmountGtq !== null && (
                      <span className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800">
                        Multa: {formatQuetzales(article.fineAmountGtq)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    {article.applicableLicenses.map((lic) => (
                      <span
                        key={lic}
                        title={`Aplica a licencia ${lic}`}
                        className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 bg-white text-[11px] font-bold text-slate-700"
                      >
                        {lic}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="mt-3 text-base font-bold text-slate-900">{article.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {article.plainSummary}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => toggleExpand(article.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="h-4 w-4" />
                        Ocultar texto legal literal
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-4 w-4" />
                        Leer texto legal literal
                      </>
                    )}
                  </button>

                  {audioEnabled && (
                    <button
                      type="button"
                      onClick={() => handleSpeak(article)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                        isSpeaking && speechStatus === 'playing'
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                          : isSpeaking && speechStatus === 'loading'
                            ? 'border-amber-300 bg-amber-50 text-amber-700'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      {isSpeaking && speechStatus === 'loading' ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          Cargando...
                        </>
                      ) : isSpeaking && speechStatus === 'playing' ? (
                        <>
                          <Square className="h-3.5 w-3.5 fill-current" />
                          Detener lectura
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3.5 w-3.5" />
                          Escuchar artículo
                        </>
                      )}
                    </button>
                  )}
                </div>

                {isExpanded && (
                  <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
                    {article.fullText}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

