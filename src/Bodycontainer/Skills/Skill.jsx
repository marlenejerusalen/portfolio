export function Skill({ data }) {
    return (
        <div className='block'>
            <div className='blockname'>{data.title} </div>
            {data.span1.length > 0 && <span>{data.span1.join(' · ')}</span>}
            {data.span2.length > 0 && <span>{data.span2.join(' · ')}</span>}
            {data.span3.length > 0 && <span>{data.span3.join(' · ')}</span>}
        </div>
    )
}