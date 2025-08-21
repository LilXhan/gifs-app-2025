import { useEffect, useRef, useState } from 'react';
import type { Gif } from '../interfaces/gif.interface';
import { getGifsByQuery, getTrendingGifs } from '../actions/get-gifs-by-query.action';

// const gifsCache: Record<string, Gif[]> = {};

export const useGifs = () => {
  const [ previousTerms, setPreviousTerms ] = useState<string[]>([]);
  const [ gifs, setGifs ] = useState<Gif[]>([])
  const [ trendingGifs, setTrendingGifs ] = useState<Gif[]>([]);

  const gifsCache = useRef<Record<string, Gif[]>>({});

  const handleSearch = async(query: string = '') => {
    query = query.trim().toLowerCase();

    if (query.length === 0 || previousTerms.includes(query)) return;

    setPreviousTerms(c => [query, ...c.splice(0, 6)]);

    const gifs = await getGifsByQuery(query);
    setGifs(gifs);

    gifsCache.current[query] = gifs;
  }

  const handleTermClicked = async(term: string) => {
    if (gifsCache.current[term]) {
      setGifs(gifsCache.current[term]);
      return;
    }

    const gifs = await getGifsByQuery(term);
    setGifs(gifs);
  }

  useEffect(() => {
    getTrendingGifs().then(
      (data) => {
        setTrendingGifs(data);
      }
    );
  }, [])

  return {
    // Values
    gifs,
    previousTerms,
    trendingGifs,
    // Methods / Actions
    handleSearch,
    handleTermClicked,
  };
}