import { useLanguage } from '../../context/LanguageContext'

export function Project({ data }) {
  const { language } = useLanguage();

  return (
    <article className='card'>
      <div className='card_preview' aria-hidden='true'>
        <span>{data.mark}</span>
      </div>
      <div className='card_subtitle'>
        {data.skills.map(function (skill) {
          return <span key={skill}>{skill}</span>
        })}
      </div>

      <div className='card_body'>
        <h3 className='card_title'>{data.title[language]}</h3>
        <p className='card_description'>{data.description[language]}</p>
        <div className='card_button'>
          {data.liveUrl && (
            <a className='card_buttonb1' href={data.liveUrl} target='_blank' rel='noreferrer'>
              Live ↗
            </a>
          )}
          <a className='card_buttonb1' href={data.repoUrl} target='_blank' rel='noreferrer'>
            GitHub ↗
          </a>
        </div>
      </div>
    </article>
  )
}