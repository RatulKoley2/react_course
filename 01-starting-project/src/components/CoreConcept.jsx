import { reactCoreData } from '../data';

export default function CoreConcept() {
    return (
        <ul>
            {reactCoreData.map((item, index) => {
                return <RenderCoreConcept key={index} title={reactCoreData[index].title}
                    description={reactCoreData[index].description}
                    image={reactCoreData[index].image}
                />
            })}
        </ul>
    );
}
function RenderCoreConcept(props) {
    return (
        <li>
            <img src={props.image} alt={props.title} />
            <h3>{props.title}</h3>
            <p>{props.description}</p>
        </li>

    )
}

const fun = () => {
    console.log("Hello")
}