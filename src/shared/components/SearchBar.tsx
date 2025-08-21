import { useEffect, useState, type KeyboardEvent } from 'react';

interface Props {
  placeholder?: string;
  onQuery: (query: string) => void;
}

export const SearchBar = ({ placeholder = 'Search', onQuery }: Props) => {

  const [query, setQuery] = useState('');

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onQuery(query);
    }, 700)

    return () => {
      clearTimeout(timeoutId);
    }
  }, [query, onQuery])

  const handleSearch = () => {    
    onQuery(query);
    setQuery('');
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if ( event.key === 'Enter' ) {
      handleSearch();
    }
  }

  return (
    <div className="search-container">
      <input 
        onChange={(e) => setQuery(e.target.value)} 
        type="text" 
        placeholder={placeholder} 
        value={query}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleSearch}>Buscar</button>
    </div>
  )
}