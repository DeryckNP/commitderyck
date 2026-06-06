import { Link } from "react-router-dom";
import "../styles/cards.css";

function CharacterCard({ character }) {
  return (
    <div className="card">
      <div className="shine"></div>

      <img
        src={character.image}
        alt={character.name}
      />

      <div className="card-content">
        <h3>{character.name}</h3>

        <p>{character.species}</p>

        <Link to={`/detail/${character.id}`}>
          Ver detalle
        </Link>
      </div>
    </div>
  );
}

export default CharacterCard;