import './App.css'
import Thumbnail from './components/Thumbnail/Thumbnail'
import Bio from './components/Bio/Bio'
import Title from './components/Title/Title'
import Members from './components/Members/Members'
import Albums from './components/Albums/Albums'
import Audio from './components/Audio/Audio'

function App() {
  return (
    <div className='app-wrapper'>
      <Thumbnail />
      <div className='app-info'>
        <Title />
        <Bio />
        <Members />
        <Albums />
        <Audio />
      </div>
    </div>
  )
}

export default App
