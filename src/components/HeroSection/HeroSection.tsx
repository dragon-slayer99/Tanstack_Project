import style from './HeroSection.module.css';


function HeroSection() {
  return (
    <div className={style.container}>
        <h1 className={style.title}>Snippets for every algorithm</h1>
        <p className={style.subtitle}>Simplified code examples and implementations of core data structures and algorithms — always accessible when you need them.</p>
    </div>
  )
}
export default HeroSection