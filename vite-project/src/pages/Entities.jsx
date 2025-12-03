import { useEffect } from "react";
import { useDBStore } from "../store/store";
import CardList from "../components/CardList";


export default function Entities() {
    const { entities, fetchEntities, page } = useDBStore();


    useEffect(() => {
        fetchEntities(page);
    }, [page]);


    return (
        <div>
            <h2 className="mb-3">Todos los personajes</h2>
            <CardList items={entities} />


            <div className="d-flex justify-content-center mt-4 gap-3">
                <button
                    className="btn btn-primary"
                    onClick={() => fetchEntities(page - 1)}
                    disabled={page === 1}
                 >
                    <i className="bi bi-arrow-left-circle"></i> Prev
                </button>


                <button
                    className="btn btn-primary"
                    onClick={() => fetchEntities(page + 1)}
                >
                    Next <i className="bi bi-arrow-right-circle"></i>
                </button>
            </div>
        </div>
    );
}