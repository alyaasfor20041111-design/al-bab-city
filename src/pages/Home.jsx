import HeroSlider from '../components/home/HeroSlider'
import Stats from '../components/home/Stats'
import AboutTeaser from '../components/home/AboutTeaser'
import YaqutQuote from '../components/home/YaqutQuote'
import LandmarksSlider from '../components/home/LandmarksSlider'
import CityDirectory from '../components/home/CityDirectory'

function Home() {
  return (
    <>
      <title>مدينة الباب</title>
      <HeroSlider />
      <Stats />
      <AboutTeaser />
      <YaqutQuote />
      <LandmarksSlider />
      <CityDirectory />
    </>
  )
}

export default Home
