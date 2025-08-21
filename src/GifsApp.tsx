import { SearchBar, CustomHeader } from './shared';
import { GifList, PreviousSearches } from './gifs';
import { useGifs } from './gifs/hooks/useGifs';

export const GifsApp = () => {
  const { trendingGifs, handleSearch, previousTerms, handleTermClicked, gifs } = useGifs();
 
  return (
    <>
      {/* Header */}
      <CustomHeader title='GIF Search Engine' description='Discover and Search the perfect GIF.' />

      {/* Search */}
      <SearchBar placeholder='Search Gif' onQuery={ handleSearch }/>

      {/* Gifs */}
      {
        gifs.length === 0
        ? 
        (
          <>
            <h1 style={{margin: 20}}>Trending gifs</h1>
            <GifList gifs={trendingGifs}/>
          </>
        )
        : 
        (
        <>
          {/* Previous Searches */}
          <PreviousSearches 
            searches={previousTerms} 
            onLabelClicked={ handleTermClicked }
            />
          <GifList gifs={gifs}/>
        </>
        )
      }

    </>
  )
}