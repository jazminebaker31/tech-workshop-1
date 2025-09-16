type Props = {


    name: string;
}





const Greeting: ({name}: Props) => Element = ({name}: Props): Element => {
    return (
        <p className="text-black"> Hi, {name}</p>

    )
}

export default Greeting;