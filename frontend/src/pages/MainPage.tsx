import Header from '../component/layout/Header.tsx'
import FirstScreen from '../component/layout/firstScreen.tsx'
import SecondScreen from '../component/layout/secondScreen.tsx'
import OurSalons from '../component/layout/ourSalons.tsx'
import Blog from '../component/layout/Blog.tsx'
import Gallery from '../component/layout/Gallery.tsx'
import Subscribe from '../component/layout/Subscribe.tsx'
import Footer from '../component/layout/footer.tsx'

export default function MainPage() {
  return (
    <>
      <Header />
      <FirstScreen />
      <SecondScreen />
      <OurSalons />
      <Blog />
      <Gallery />
      <Subscribe />
      <Footer />
    </>
  )
}
