import { useEffect } from "react";
import { useDBStore } from "../store/store";
import CardList from "../components/CardList";


export default function Home() {
    const { entities, fetchEntities } = useDBStore();


    useEffect(() => {
        fetchEntities(1);
    }, []);


    return (
        <div>
            <div className="text-center mb-4">
                <h1 className="fw-bold">DragonBall Universe</h1>
                <p className="lead">Explora personajes del universo DragonBall</p>
           </div>


            <CardList items={entities} />
        </div>
);
}