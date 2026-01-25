import { Header } from '../header/header'
import { Footer } from '../footer/footer'
import { SectionOne } from '../sectionOne/sectionOne'
import { SectionTwo } from '../sectionTwo/sectionTwo'
import { SectionThree } from '../sectionThree/sectionThree'
import { SectionFour } from '../sectionFour/sectionFour'
import '../style/style.css'
import '../style/reset.css'

export const App = () => {
    return (
    <>
        <Header />
        <SectionOne />
        <SectionTwo />
        <SectionThree />
        <SectionFour />
        <Footer />
    </>
    )
}