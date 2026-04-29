import { useEffect, useState } from "react";

export default function MovieModal({movie, onClose}) {
    const [details,setDetails] = useState(null);

    useEffect(() => {
        if(!movie) return;
            const fetchDetail = async () => {
                const res = await fetch(`https://www.omdbapi.com/?i=${movie.imdbID}&apikey=36318234`);
                const data = await res.json();
                setDetails(data);
            };
            fetchDetail();
    }, [movie]);

    if(!movie) return null;
    
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e)=>{
                    e.stopPropagation();}}
            >
                <button className="close-btn" onClick={onClose}>
                    ✖
                </button>

                {!details ? (
                    <p>Loading...</p>
                ) : (
                    <>
                        <img src={
                            details.Poster && details.Poster !== "N/A" ? 
                            details.Poster : "https://via.placeholder.com/300x450?text=No+Image"
                        } 
                            alt={details.Title} 
                        onError={(e) => {
                        e.target.src = "https://via.placeholder.com/300x450?text=No+Image";
                        }}
                        />
                <h2>{details.Title}</h2>
                
                <p><strong>⭐ Rating:</strong> {details.imdbRating}</p>
                <p><strong>🎭 Actors:</strong> {details.Actors}</p>
                <p><strong>🎥 Genre:</strong> {details.Genre}</p>
                <p><strong>⏱ Runtime:</strong> {details.Runtime}</p>

                <p className="plot">{details.Plot}</p>
                </>
            )}
            </div>
        </div>
        );
}