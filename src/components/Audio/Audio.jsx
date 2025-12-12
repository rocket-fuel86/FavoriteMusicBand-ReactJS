import "./Audio.css"
import testSong from "../../audio/song.mp3"

export default function Audio() {
    return (
        <figure className="audio-wrapper">
            <h1 className="audio-title">Трек "Hit #2": </h1>
            <audio controls src={ testSong }></audio>
        </figure>
    )
}