import "./Albums.css"
import Album from "../Album/Album"

import albumCover_1 from "../../img/125rue.jpg"
import albumCover_2 from "../../img/discography.jpg"

export default function Albums() {
    const album_1 = { 
        coverImageComponent: albumCover_1, 
        title: "125, Rue Montmartre", 
        year: "2000" 
    }
    const album_2 = { 
        coverImageComponent: albumCover_2, 
        title: "Discography", 
        year: "2019" 
    }

    return (
        <>
            <h1 className="title">Альбомы</h1>
            <div className="albums">
                <Album {...album_1} />
                <Album {...album_2} />
            </div>
        </>
    )
}
