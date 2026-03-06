import { Header } from "../components/Header"
import { Card } from "../components/Card"
import { Footer } from "../components/Footer"

export function Home(){
    return(
    <>
        <Header />

        <main className="layout">

                <section className="cards">
                    <Card />
                    <Card />
                    <Card />
                    <Card />
                </section>

            <Footer />

        </main>
    </>
    )
}