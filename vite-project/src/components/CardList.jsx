import Card from "./Card";

export default function CardList({ items }) {
    return (
        <div className="row">
            {items.map((c) => (
                <Card
                    key={c.id}
                    name={c.name}
                    image={c.image}
                    race={c.race}
                    ki={c.ki}
                 />
           ))}
        </div>
    );
}