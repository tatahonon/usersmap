interface MapInputProps {
    query: string;
    setQuery: React.Dispatch<React.SetStateAction<string>>;
}

export default function MapInput({query, setQuery} : MapInputProps) {
    return(
       <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder='Фільтр за інтересом, напр. "hiking"'
          style={{
            padding: "10px 12px",
            borderRadius: 10,
            border: "1px solid rgba(0,0,0,.15)",
            minWidth: 280,
              minHeight: 30,
            fontSize:15,
          }}
       />)
    }  