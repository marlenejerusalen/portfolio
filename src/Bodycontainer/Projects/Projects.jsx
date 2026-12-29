import { Cards } from './Cards'
import './Projects.css'
import { Project } from './Project'

export function Projects() {
  return (

    <section className='part_2'>
      <div className='titles'>
        <span> <span className='text_color'>#</span>projects</span>
        <div className='linea_horizontal'></div>
        <a className='projects_span2' href='https://github.com/marlenejerusalen' target='_blank' rel='noreferrer'>
          View all ~~&gt;
        </a>
      </div>

      <div className='part2_card'>


        {Cards.map(function (Card) {
          return <Project data={Card} key={Card.id}></Project>
        })}

      </div>

    </section>
  )
}