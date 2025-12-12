import thumbnailImg from "../../img/thumbnail.jpg"
import "./Thumbnail.css"

export default function Thumbnail() {
    return (
        <div className="thumbnail_wrapper">
            <img className="thumbnail_img" src={thumbnailImg} alt="" />
        </div>
    )
}