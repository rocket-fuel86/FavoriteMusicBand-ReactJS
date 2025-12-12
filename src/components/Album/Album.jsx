import "./Album.css"

export default function Album({ coverImageComponent, title, year }) {
    return (
        <div className="album-wrapper">
            <div className="album-cover">
                <img className="album-cover__img" src={coverImageComponent} alt="" />
            </div>
            <div className="album-info">
                <p className="album-title">{title}</p>
                <p className="album-year">{year}</p>
            </div>
        </div>
    )
}