import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { githubFallbackRepos } from '../data';

interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  homepage: string;
  language: string;
  created_at: string;
  fork: boolean;
}

export default function Projects() {
  const [allRepos, setAllRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    fetch('https://api.github.com/users/Koheinn/repos?per_page=100&sort=created&direction=desc')
      .then((res) => {
        if (!res.ok) throw new Error('API Rate Limit or Network Error');
        return res.json();
      })
      .then((data: Repo[]) => {
        if (Array.isArray(data)) {
          const relevant = data.filter((r) => !r.fork);
          setAllRepos(relevant.length > 0 ? relevant : (githubFallbackRepos as Repo[]));
        } else {
          setAllRepos(githubFallbackRepos as Repo[]);
        }
        setLoading(false);
      })
      .catch(() => {
        setAllRepos(githubFallbackRepos as Repo[]);
        setLoading(false);
      });
  }, []);

  const filters = useMemo(() => {
    const langs = new Set<string>();
    allRepos.forEach((r) => {
      if (r.language) langs.add(r.language);
    });
    return ['All', ...Array.from(langs).slice(0, 5)];
  }, [allRepos]);

  const filteredRepos = useMemo(() => {
    return allRepos.filter((repo) => {
      const matchesSearch = (repo.name + (repo.description || ''))
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === 'All' || repo.language === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [allRepos, searchQuery, activeFilter]);

  const totalPages = Math.ceil(filteredRepos.length / itemsPerPage) || 1;
  const currentRepos = filteredRepos.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, activeFilter]);

  return (
    <section id="repositories" className="section-shell bg-section-fade">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="max-w-2xl mb-12"
        >
          <p className="section-label mb-3">GitHub</p>
          <h2 className="text-4xl md:text-5xl text-ink mb-4">Repositories</h2>
          <p className="text-lg text-muted">
            Public work from github.com/Koheinn — searchable and filterable by language.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row justify-between gap-5 mb-10">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-2 text-sm font-medium border transition-colors ${
                  activeFilter === filter
                    ? 'bg-ink text-paper border-ink'
                    : 'bg-paper text-muted border-line hover:border-ink/40 hover:text-ink'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="text"
              placeholder="Search repositories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-paper border border-line pl-10 pr-4 py-2.5 text-sm text-ink focus:outline-none focus:border-teal transition-colors"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-teal border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 min-h-[320px]">
              <AnimatePresence mode="popLayout">
                {currentRepos.map((repo) => (
                  <motion.article
                    layout
                    key={repo.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.25 }}
                    className="panel p-6 flex flex-col min-h-[240px] hover:border-teal/40 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <h3 className="text-xl text-ink font-display leading-snug">{repo.name}</h3>
                      <div className="flex gap-2 shrink-0">
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-muted hover:text-teal transition-colors"
                          aria-label={`${repo.name} on GitHub`}
                        >
                          <Github className="w-5 h-5" />
                        </a>
                        {repo.homepage && (
                          <a
                            href={repo.homepage}
                            target="_blank"
                            rel="noreferrer"
                            className="text-muted hover:text-teal transition-colors"
                            aria-label={`${repo.name} live site`}
                          >
                            <ExternalLink className="w-5 h-5" />
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-muted leading-relaxed flex-grow mb-5">
                      {repo.description || 'No description provided.'}
                    </p>
                    {repo.language && (
                      <div className="pt-4 border-t border-line flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-teal" />
                        <span className="text-sm text-muted">{repo.language}</span>
                      </div>
                    )}
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-12">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-2 border border-line bg-paper text-ink disabled:opacity-40 hover:border-teal transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-sm text-muted">
                  {currentPage} / {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 border border-line bg-paper text-ink disabled:opacity-40 hover:border-teal transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
