interface Props{
    title: string;
}

const ArrowFunctionComponentWithProps = ({title}: Props) => {
    return <h1 className="text-center text-2xl font-bold mt-8">{title}</h1>
}
export default ArrowFunctionComponentWithProps