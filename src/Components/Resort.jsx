export default function Resort(props){
    return <div className="Resort">
        <img src={props.image} alt="" width="150px"  />
        <h2><b>{props.country}</b></h2>
        <h3><b>{props.name}</b></h3>
        {Number(props.rating) < 4 ?
        <p style={{ color: 'rgb(255, 60, 0)' }}>{props.rating} ★</p> :
        <p style={{ color: 'rgb(60, 255, 0)' }}>{props.rating} ★</p>}
        <p>${props.rate}/night</p>
    </div>
}